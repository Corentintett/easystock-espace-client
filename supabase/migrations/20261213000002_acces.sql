-- Lecture : chacun ne voit que son espace, et dans son espace que son
-- périmètre (un client ou une agence) s'il en a un. Aucune écriture directe.

create function mon_role(p_espace uuid) returns text
language sql stable security definer set search_path = public as $$
  select role from membres where espace_id = p_espace and user_id = auth.uid()
$$;

create function vehicule_visible(p_espace uuid, p_client text, p_agence text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from membres m
    where m.espace_id = p_espace and m.user_id = auth.uid()
      and (m.perimetre is null or m.perimetre in (p_client, p_agence)))
$$;

alter table espaces enable row level security;
alter table membres enable row level security;
alter table vehicules enable row level security;
alter table controles enable row level security;
alter table alertes enable row level security;
alter table notes enable row level security;
alter table demandes_controle enable row level security;

revoke all on espaces, membres, vehicules, controles, alertes, notes,
  demandes_controle from anon, authenticated;
grant select on espaces, membres, vehicules, controles, alertes, notes,
  demandes_controle to authenticated;

create policy lecture on espaces for select to authenticated
  using (mon_role(id) is not null);
create policy lecture on membres for select to authenticated
  using (mon_role(espace_id) is not null);
create policy lecture on vehicules for select to authenticated
  using (vehicule_visible(espace_id, client, agence));
create policy lecture on controles for select to authenticated
  using (exists (select 1 from vehicules v where v.id = vehicule_id));
create policy lecture on alertes for select to authenticated
  using (exists (select 1 from vehicules v where v.id = vehicule_id));
create policy lecture on demandes_controle for select to authenticated
  using (exists (select 1 from vehicules v where v.id = vehicule_id));
create policy lecture on notes for select to authenticated
  using (exists (select 1 from alertes a where a.id = alerte_id));

revoke execute on function mon_role(uuid) from public, anon;
revoke execute on function vehicule_visible(uuid, text, text) from public, anon;
grant execute on function mon_role(uuid), vehicule_visible(uuid, text, text)
  to authenticated;
