-- Factures EasyStock mises à disposition du client. Lecture : les admins de
-- tout l'espace (une facture couvre tout l'espace) et l'opérateur. Fichiers :
-- <espace>/factures/<fichier>.pdf.

create table factures (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  numero text not null unique check (length(trim(numero)) > 0),
  emise_le date not null,
  montant_ht numeric(12, 2) not null check (montant_ht > 0),
  montant_ttc numeric(12, 2) not null check (montant_ttc >= montant_ht),
  statut text not null default 'a_payer' check (statut in ('a_payer', 'payee')),
  payee_le date,
  chemin text not null unique,
  deposee_le timestamptz not null default now(),
  deposee_par text not null,
  check ((statut = 'payee') = (payee_le is not null))
);
create index on factures (espace_id, emise_le desc);

-- Une préparation n'est facturée qu'une fois.
create table facture_preparations (
  preparation_id uuid primary key references preparations on delete cascade,
  facture_id uuid not null references factures on delete cascade,
  espace_id uuid not null references espaces on delete cascade
);
create index on facture_preparations (facture_id);

create function facture_visible(p_espace uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select est_operateur() or exists (select 1 from membres where espace_id = p_espace
    and user_id = auth.uid() and role = 'admin' and perimetre is null)
$$;

alter table factures enable row level security;
alter table facture_preparations enable row level security;
revoke all on factures, facture_preparations from anon, authenticated;
grant select on factures, facture_preparations to authenticated;
create policy lecture on factures for select to authenticated using (facture_visible(espace_id));
create policy lecture on facture_preparations for select to authenticated
  using (facture_visible(espace_id));

insert into storage.buckets (id, name, public) values ('factures', 'factures', false)
on conflict (id) do nothing;

create function espace_du_chemin_facture(p_chemin text) returns uuid
language plpgsql immutable as $$
begin
  if split_part(p_chemin, '/', 2) <> 'factures' or p_chemin not like '%.pdf' then return null; end if;
  return split_part(p_chemin, '/', 1)::uuid;
exception when invalid_text_representation then
  return null;
end $$;

create function facture_fichier_visible(p_chemin text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(facture_visible(espace_du_chemin_facture(p_chemin)), false)
    and espace_du_chemin_facture(p_chemin) is not null
$$;

create function facture_fichier_deposable(p_chemin text) returns boolean
language sql stable security definer set search_path = public as $$
  select est_operateur()
    and exists (select 1 from espaces where id = espace_du_chemin_facture(p_chemin))
$$;

create policy factures_lecture on storage.objects for select to authenticated
  using (bucket_id = 'factures' and public.facture_fichier_visible(name));
create policy factures_depot on storage.objects for insert to authenticated
  with check (bucket_id = 'factures' and public.facture_fichier_deposable(name));
