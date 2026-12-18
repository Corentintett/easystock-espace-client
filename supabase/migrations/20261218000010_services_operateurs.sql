-- Services souscrits par espace, et opérateurs EasyStock. Un opérateur n'est
-- pas membre d'un espace : il traite les préparations et dépose les factures de
-- tous les espaces. On n'en ajoute qu'en service_role.

alter table espaces add column services text[] not null default '{controle_siv}'
  check (services <@ array['controle_siv', 'preparation'] and cardinality(services) > 0);

create table operateurs (
  user_id uuid primary key references auth.users on delete cascade,
  nom text not null check (length(trim(nom)) > 0),
  ajoute_le timestamptz not null default now()
);
alter table operateurs enable row level security;
revoke all on operateurs from anon, authenticated;
grant select on operateurs to authenticated;
create policy soi_meme on operateurs for select to authenticated using (user_id = auth.uid());

create function est_operateur() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from operateurs where user_id = auth.uid())
$$;

create function exiger_operateur() returns operateurs
language plpgsql stable security definer set search_path = public as $$
declare o operateurs;
begin
  select * into o from operateurs where user_id = auth.uid();
  if o.user_id is null then
    raise exception 'Accès refusé : action réservée à l''équipe EasyStock' using errcode = '42501';
  end if;
  return o;
end $$;

create function exiger_service(p_espace uuid, p_service text) returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if not exists (select 1 from espaces where id = p_espace and p_service = any (services)) then
    raise exception 'Ce service n''est pas souscrit par votre espace' using errcode = '42501';
  end if;
end $$;

-- L'opérateur lit le nom et les services de chaque espace, rien d'autre.
create policy operateur on espaces for select to authenticated using (est_operateur());
