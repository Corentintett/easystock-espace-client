-- Fichiers : <espace>/<véhicule>/<fichier>. Cartes grises déposées par le
-- client, certificats du SIV posés par le robot. On ne voit un fichier que
-- si l'on voit le véhicule (même règle que les tables).

insert into storage.buckets (id, name, public)
values ('cartes-grises', 'cartes-grises', false), ('certificats', 'certificats', false)
on conflict (id) do nothing;

create function vehicule_du_chemin(p_chemin text) returns uuid
language plpgsql immutable as $$
begin
  return split_part(p_chemin, '/', 2)::uuid;
exception when invalid_text_representation then
  return null;
end $$;

create function fichier_visible(p_chemin text) returns boolean
language sql stable security invoker set search_path = public as $$
  select exists (select 1 from vehicules
    where id = vehicule_du_chemin(p_chemin)
      and espace_id::text = split_part(p_chemin, '/', 1))
$$;

create policy espace_lecture on storage.objects for select to authenticated
  using (bucket_id in ('cartes-grises', 'certificats') and public.fichier_visible(name));

create policy espace_depot on storage.objects for insert to authenticated
  with check (bucket_id = 'cartes-grises' and public.fichier_visible(name)
    and public.mon_role(split_part(name, '/', 1)::uuid) in ('admin', 'gestionnaire'));

grant execute on function vehicule_du_chemin(text), fichier_visible(text) to authenticated;
