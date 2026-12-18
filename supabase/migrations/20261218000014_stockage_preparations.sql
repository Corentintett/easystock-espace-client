-- Photos : <espace>/<vehicule>/preparations/<preparation>/<fichier>. Seul
-- l'opérateur dépose, sur une préparation planifiée ou en cours. Le client voit
-- les photos des véhicules de son périmètre (même règle que les tables).

insert into storage.buckets (id, name, public) values ('preparations', 'preparations', false)
on conflict (id) do nothing;

create function photo_deposable(p_chemin text) returns boolean
language sql stable security definer set search_path = public as $$
  select est_operateur() and exists (select 1 from preparations p
    where p.id::text = split_part(p_chemin, '/', 4)
      and p.statut in ('planifiee', 'en_cours')
      and p_chemin like format('%s/%s/preparations/%s/%%', p.espace_id, p.vehicule_id, p.id))
$$;

create policy preparations_lecture on storage.objects for select to authenticated
  using (bucket_id = 'preparations' and (public.est_operateur() or public.fichier_visible(name)));

create policy preparations_depot on storage.objects for insert to authenticated
  with check (bucket_id = 'preparations' and public.photo_deposable(name));
