-- Écritures : uniquement par ces fonctions, qui vérifient le rôle et le
-- périmètre de l'appelant. Une erreur métier remonte avec un code dédié.

create function exiger_role(p_espace uuid, p_roles text[]) returns membres
language plpgsql stable security definer set search_path = public as $$
declare v_membre membres;
begin
  select * into v_membre from membres
  where espace_id = p_espace and user_id = auth.uid();
  if v_membre.id is null or not (v_membre.role = any (p_roles)) then
    raise exception 'Accès refusé : action réservée à %', array_to_string(p_roles, ', ')
      using errcode = '42501';
  end if;
  return v_membre;
end $$;

-- L'équipe et l'import : un admin de tout l'espace. Un admin limité à une agence
-- élargirait son propre périmètre, ou toucherait des véhicules qu'il ne voit pas.
create function exiger_admin_complet(p_espace uuid) returns membres
language plpgsql stable security definer set search_path = public as $$
declare v_membre membres;
begin
  v_membre := exiger_role(p_espace, array['admin']);
  if v_membre.perimetre is not null then
    raise exception 'Accès refusé : action réservée à un admin de tout l''espace'
      using errcode = '42501';
  end if;
  return v_membre;
end $$;

create function vehicule_traitable(p_vehicule uuid) returns vehicules
language plpgsql stable security definer set search_path = public as $$
declare v vehicules;
begin
  select * into v from vehicules where id = p_vehicule;
  if v.id is null or not vehicule_visible(v.espace_id, v.client, v.agence) then
    raise exception 'Véhicule introuvable dans votre périmètre' using errcode = '42501';
  end if;
  perform exiger_role(v.espace_id, array['admin', 'gestionnaire']);
  return v;
end $$;

create function alerte_traiter(p_alerte uuid, p_etape text, p_responsable uuid, p_note text)
returns void language plpgsql security definer set search_path = public as $$
declare a alertes; v_membre membres;
begin
  select * into a from alertes where id = p_alerte;
  if a.id is null then raise exception 'Alerte introuvable' using errcode = 'P0002'; end if;
  perform vehicule_traitable(a.vehicule_id);
  v_membre := exiger_role(a.espace_id, array['admin', 'gestionnaire']);
  if p_responsable is not null and not exists (
    select 1 from membres where id = p_responsable and espace_id = a.espace_id) then
    raise exception 'Responsable hors de votre espace' using errcode = '22023';
  end if;
  update alertes set etape = p_etape, responsable_id = p_responsable,
    levee_le = case when p_etape = 'levee' then coalesce(levee_le, now()) end
  where id = p_alerte;
  if length(trim(coalesce(p_note, ''))) > 0 then
    insert into notes (espace_id, alerte_id, auteur, texte)
    values (a.espace_id, p_alerte, v_membre.nom, trim(p_note));
  end if;
end $$;

create function controle_demander(p_vehicule uuid) returns uuid
language plpgsql security definer set search_path = public as $$
declare v vehicules; v_id uuid;
begin
  v := vehicule_traitable(p_vehicule);
  insert into demandes_controle (espace_id, vehicule_id, demandee_par)
  values (v.espace_id, v.id, auth.uid()) returning id into v_id;
  return v_id;
end $$;

create function carte_grise_deposer(p_vehicule uuid, p_chemin text) returns void
language plpgsql security definer set search_path = public as $$
declare v vehicules;
begin
  v := vehicule_traitable(p_vehicule);
  if split_part(p_chemin, '/', 1) <> v.espace_id::text then
    raise exception 'Le fichier doit être rangé dans le dossier de votre espace'
      using errcode = '22023';
  end if;
  update vehicules set carte_grise_chemin = p_chemin, carte_grise_etat = 'a_lire',
    carte_grise_note = null where id = v.id;
end $$;

create function visite_noter(p_espace uuid) returns void
language sql security definer set search_path = public as $$
  update membres set derniere_visite = now()
  where espace_id = p_espace and user_id = auth.uid()
$$;
