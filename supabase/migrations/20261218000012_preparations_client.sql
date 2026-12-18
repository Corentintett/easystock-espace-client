-- Demandes côté client : un admin ou un gestionnaire, dans son périmètre, sur un
-- espace qui a souscrit le service. Annulation tant que rien n'est planifié.

create function preparation_demande_valide(p_souhaitee_le date, p_lieu text) returns void
language plpgsql stable as $$
begin
  if p_souhaitee_le is null or p_souhaitee_le < current_date then
    raise exception 'La date voulue doit être aujourd''hui ou plus tard' using errcode = '22023';
  end if;
  if length(trim(coalesce(p_lieu, ''))) = 0 then
    raise exception 'Indiquez le lieu où se trouvera le véhicule' using errcode = '22023';
  end if;
end $$;

create function preparation_reprise_valide(p_reprend uuid, p_vehicule uuid) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if p_reprend is not null and not exists (select 1 from preparations
    where id = p_reprend and vehicule_id = p_vehicule and statut = 'non_realisee') then
    raise exception 'Seule une préparation non réalisée de ce véhicule peut être reprise'
      using errcode = '22023';
  end if;
end $$;

create function preparation_demander(p_vehicule uuid, p_type text, p_souhaitee_le date,
  p_lieu text, p_commentaire text, p_reprend uuid default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare v vehicules; v_id uuid;
begin
  v := vehicule_traitable(p_vehicule);
  perform exiger_service(v.espace_id, 'preparation');
  if v.sorti_le is not null then
    raise exception 'Ce véhicule est sorti de votre parc' using errcode = '22023';
  end if;
  perform preparation_demande_valide(p_souhaitee_le, p_lieu);
  perform preparation_reprise_valide(p_reprend, v.id);
  insert into preparations (espace_id, vehicule_id, plaque, modele, type, souhaitee_le, lieu,
    commentaire, demandee_par, reprend_id)
  values (v.espace_id, v.id, v.plaque, v.modele, p_type, p_souhaitee_le, trim(p_lieu),
    nullif(trim(p_commentaire), ''), auth.uid(), p_reprend)
  returning id into v_id;
  return v_id;
exception when check_violation then
  raise exception 'Type de préparation inconnu : %', p_type using errcode = '22023';
end $$;

create function preparation_annuler(p_preparation uuid) returns void
language plpgsql security definer set search_path = public as $$
declare p preparations;
begin
  select * into p from preparations where id = p_preparation for update;
  if p.id is null then raise exception 'Préparation introuvable' using errcode = 'P0002'; end if;
  perform vehicule_traitable(p.vehicule_id);
  if p.statut <> 'demandee' then
    raise exception 'Seule une demande pas encore planifiée peut être annulée' using errcode = '22023';
  end if;
  update preparations set statut = 'annulee', cloturee_le = now() where id = p.id;
end $$;
