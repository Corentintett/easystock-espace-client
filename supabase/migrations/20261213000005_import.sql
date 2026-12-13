-- Import de la flotte : le fichier fait foi. Les véhicules absents du
-- fichier sortent du parc (plus surveillés), sans être effacés. Une plaque
-- en double garde sa première ligne ; les suivantes comptent comme refusées.

create function flotte_lignes_valides(p_lignes jsonb)
returns table (plaque text, modele text, client text, agence text, date_pi date)
language sql immutable set search_path = public as $$
  select distinct on (upper(trim(l->>'plaque')))
    upper(trim(l->>'plaque')), nullif(trim(l->>'modele'), ''),
    nullif(trim(l->>'client'), ''), nullif(trim(l->>'agence'), ''),
    (l->>'date_premiere_immatriculation')::date
  from jsonb_array_elements(p_lignes) with ordinality as e(l, rang)
  where upper(trim(l->>'plaque')) ~ '^[A-Z]{2}-[0-9]{3}-[A-Z]{2}$'
  order by upper(trim(l->>'plaque')), rang
$$;

create function flotte_importer(p_espace uuid, p_lignes jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_valides int; v_ajoutes int; v_sortis int;
begin
  perform exiger_role(p_espace, array['admin']);
  create temp table lot on commit drop as select * from flotte_lignes_valides(p_lignes);
  select count(*) into v_valides from lot;
  insert into vehicules (espace_id, plaque, modele, client, agence, date_premiere_immatriculation)
  select p_espace, l.plaque, l.modele, l.client, l.agence, l.date_pi from lot l
  on conflict (espace_id, plaque) do nothing;
  get diagnostics v_ajoutes = row_count;
  update vehicules v set modele = coalesce(l.modele, v.modele), client = l.client,
    agence = l.agence, sorti_le = null,
    date_premiere_immatriculation = coalesce(l.date_pi, v.date_premiere_immatriculation)
  from lot l where v.espace_id = p_espace and v.plaque = l.plaque;
  update vehicules set sorti_le = current_date where espace_id = p_espace
    and sorti_le is null and plaque not in (select plaque from lot);
  get diagnostics v_sortis = row_count;
  return jsonb_build_object('ajoutes', v_ajoutes, 'mis_a_jour', v_valides - v_ajoutes,
    'sortis', v_sortis, 'refuses', jsonb_array_length(p_lignes) - v_valides);
end $$;
