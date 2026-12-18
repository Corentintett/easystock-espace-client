-- Dépôt d'une facture et passage à « payée » : par l'opérateur seulement. Seules
-- des préparations faites du même espace se facturent ; un passage pour rien
-- (non réalisée) ne se facture pas.

create function facture_valider(p_espace uuid, p_numero text, p_emise_le date,
  p_chemin text, p_preparations uuid[]) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if length(trim(coalesce(p_numero, ''))) = 0 then
    raise exception 'Indiquez le numéro de la facture' using errcode = '22023';
  end if;
  if p_emise_le is null or p_emise_le > current_date then
    raise exception 'La date de facture est absente ou dans le futur' using errcode = '22023';
  end if;
  if espace_du_chemin_facture(p_chemin) is distinct from p_espace then
    raise exception 'Le PDF doit être rangé dans le dossier factures de l''espace'
      using errcode = '22023';
  end if;
  if exists (select 1 from unnest(coalesce(p_preparations, '{}')) x(id) where not exists (
    select 1 from preparations p where p.id = x.id and p.espace_id = p_espace and p.statut = 'faite')) then
    raise exception 'Seules des préparations faites de cet espace se facturent' using errcode = '22023';
  end if;
end $$;

create function facture_deposer(p_espace uuid, p_numero text, p_emise_le date,
  p_montant_ht numeric, p_montant_ttc numeric, p_chemin text, p_preparations uuid[])
returns uuid language plpgsql security definer set search_path = public as $$
declare o operateurs; v_id uuid;
begin
  o := exiger_operateur();
  perform facture_valider(p_espace, p_numero, p_emise_le, p_chemin, p_preparations);
  insert into factures (espace_id, numero, emise_le, montant_ht, montant_ttc, chemin, deposee_par)
  values (p_espace, trim(p_numero), p_emise_le, p_montant_ht, p_montant_ttc, p_chemin, o.nom)
  returning id into v_id;
  insert into facture_preparations (facture_id, preparation_id, espace_id)
  select v_id, x, p_espace from unnest(coalesce(p_preparations, '{}')) x;
  return v_id;
exception
  when unique_violation then
    raise exception 'Numéro de facture déjà utilisé, ou préparation déjà facturée'
      using errcode = '23505';
  when check_violation or not_null_violation then
    raise exception 'Montants incohérents : HT positif, TTC au moins égal au HT'
      using errcode = '22023';
end $$;

create function facture_marquer_payee(p_facture uuid, p_payee_le date) returns void
language plpgsql security definer set search_path = public as $$
declare f factures;
begin
  perform exiger_operateur();
  select * into f from factures where id = p_facture for update;
  if f.id is null then raise exception 'Facture introuvable' using errcode = 'P0002'; end if;
  if f.statut = 'payee' then
    raise exception 'Cette facture est déjà marquée payée' using errcode = '22023';
  end if;
  if p_payee_le is null or p_payee_le > current_date then
    raise exception 'La date de paiement est absente ou dans le futur' using errcode = '22023';
  end if;
  update factures set statut = 'payee', payee_le = p_payee_le where id = p_facture;
end $$;
