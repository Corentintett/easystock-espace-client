-- Atelier : l'opérateur EasyStock fait avancer la préparation. Chaque action
-- vérifie le statut de départ ; une transition impossible est refusée.

create function preparation_a_traiter(p_preparation uuid, p_statuts text[]) returns preparations
language plpgsql security definer set search_path = public as $$
declare p preparations;
begin
  select * into p from preparations where id = p_preparation for update;
  if p.id is null then raise exception 'Préparation introuvable' using errcode = 'P0002'; end if;
  if not (p.statut = any (p_statuts)) then
    raise exception 'Action impossible sur une préparation « % » (attendu : %)',
      p.statut, array_to_string(p_statuts, ' ou ') using errcode = '22023';
  end if;
  return p;
end $$;

create function preparation_planifier(p_preparation uuid, p_le date) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform exiger_operateur();
  perform preparation_a_traiter(p_preparation, array['demandee', 'planifiee']);
  if p_le is null or p_le < current_date then
    raise exception 'La date de passage doit être aujourd''hui ou plus tard' using errcode = '22023';
  end if;
  update preparations set statut = 'planifiee', planifiee_le = p_le where id = p_preparation;
end $$;

create function preparation_commencer(p_preparation uuid) returns void
language plpgsql security definer set search_path = public as $$
declare o operateurs;
begin
  o := exiger_operateur();
  perform preparation_a_traiter(p_preparation, array['planifiee']);
  update preparations set statut = 'en_cours', commencee_le = now(), operateur = o.nom
  where id = p_preparation;
end $$;

create function preparation_refuser(p_preparation uuid, p_motif text) returns void
language plpgsql security definer set search_path = public as $$
declare o operateurs;
begin
  o := exiger_operateur();
  perform preparation_a_traiter(p_preparation, array['demandee', 'planifiee']);
  if length(trim(coalesce(p_motif, ''))) = 0 then
    raise exception 'Indiquez au client pourquoi la demande est refusée' using errcode = '22023';
  end if;
  update preparations set statut = 'refusee', motif = trim(p_motif), cloturee_le = now(),
    operateur = o.nom where id = p_preparation;
end $$;

-- La photo de l'emplacement (constat d'absence) se prend dès que c'est planifié ;
-- les vues du véhicule, seulement une fois la préparation commencée.
create function preparation_photo_ajouter(p_preparation uuid, p_vue text, p_chemin text,
  p_prise_le timestamptz) returns uuid
language plpgsql security definer set search_path = public as $$
declare o operateurs; p preparations; v_id uuid;
begin
  o := exiger_operateur();
  p := preparation_a_traiter(p_preparation, case when p_vue = 'emplacement'
    then array['planifiee', 'en_cours'] else array['en_cours'] end);
  if p_chemin not like format('%s/%s/preparations/%s/%%', p.espace_id, p.vehicule_id, p.id) then
    raise exception 'La photo doit être rangée dans le dossier de cette préparation'
      using errcode = '22023';
  end if;
  insert into preparation_photos (espace_id, preparation_id, vue, chemin, prise_le, deposee_par)
  values (p.espace_id, p.id, p_vue, p_chemin, p_prise_le, o.nom) returning id into v_id;
  return v_id;
exception when check_violation then
  raise exception 'Vue inconnue : %', p_vue using errcode = '22023';
end $$;

create function preparation_terminer(p_preparation uuid) returns void
language plpgsql security definer set search_path = public as $$
declare o operateurs; v_manquantes text[];
begin
  o := exiger_operateur();
  perform preparation_a_traiter(p_preparation, array['en_cours']);
  v_manquantes := array(select unnest(vues_obligatoires()) except
    select vue from preparation_photos where preparation_id = p_preparation);
  if cardinality(v_manquantes) > 0 then
    raise exception 'Photos manquantes : %', array_to_string(v_manquantes, ', ')
      using errcode = '22023';
  end if;
  update preparations set statut = 'faite', cloturee_le = now(), operateur = o.nom
  where id = p_preparation;
end $$;

-- Véhicule absent ou clé indisponible au passage : une issue à part du refus,
-- prouvée par une photo de l'emplacement. Elle n'est pas facturée.
create function preparation_constater_absence(p_preparation uuid, p_motif text, p_note text)
returns void language plpgsql security definer set search_path = public as $$
declare o operateurs;
begin
  o := exiger_operateur();
  perform preparation_a_traiter(p_preparation, array['planifiee', 'en_cours']);
  if p_motif is null or p_motif not in ('vehicule_absent', 'cle_indisponible') then
    raise exception 'Motif inconnu : %', p_motif using errcode = '22023';
  end if;
  if not exists (select 1 from preparation_photos
    where preparation_id = p_preparation and vue = 'emplacement') then
    raise exception 'Photo de l''emplacement obligatoire' using errcode = '22023';
  end if;
  update preparations set statut = 'non_realisee', motif_non_realisation = p_motif,
    motif = nullif(trim(p_note), ''), cloturee_le = now(), operateur = o.nom
  where id = p_preparation;
end $$;
