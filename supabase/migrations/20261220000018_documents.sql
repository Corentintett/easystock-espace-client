-- Documents du client déposés par EasyStock : contrat signé, avenants, PV de remise
-- de clés… Lecture : les admins de tout l'espace et l'opérateur. Fichiers :
-- <espace>/documents/<fichier>.pdf. Un document déposé reste ; on n'en retire pas.

create function types_document() returns text[]
language sql immutable as $$
  select array['contrat', 'avenant', 'pv_remise_cles', 'reglement_site',
    'attestation_assurance', 'autre']
$$;

create table documents (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  type text not null check (type = any (types_document())),
  titre text not null check (length(trim(titre)) > 0),
  date_document date not null,
  chemin text not null unique,
  deposee_le timestamptz not null default now(),
  deposee_par text not null
);
create index on documents (espace_id, date_document desc);

-- Même règle que les factures : des pièces de direction.
create function document_visible(p_espace uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select facture_visible(p_espace)
$$;

alter table documents enable row level security;
revoke all on documents from anon, authenticated;
grant select on documents to authenticated;
create policy lecture on documents for select to authenticated using (document_visible(espace_id));

insert into storage.buckets (id, name, public) values ('documents', 'documents', false)
on conflict (id) do nothing;

create function espace_du_chemin_document(p_chemin text) returns uuid
language plpgsql immutable as $$
begin
  if split_part(p_chemin, '/', 2) <> 'documents' or p_chemin not like '%.pdf' then return null; end if;
  return split_part(p_chemin, '/', 1)::uuid;
exception when invalid_text_representation then
  return null;
end $$;

create function document_fichier_visible(p_chemin text) returns boolean
language sql stable security definer set search_path = public as $$
  select espace_du_chemin_document(p_chemin) is not null
    and coalesce(document_visible(espace_du_chemin_document(p_chemin)), false)
$$;

create function document_fichier_deposable(p_chemin text) returns boolean
language sql stable security definer set search_path = public as $$
  select est_operateur()
    and exists (select 1 from espaces where id = espace_du_chemin_document(p_chemin))
$$;

create policy documents_lecture on storage.objects for select to authenticated
  using (bucket_id = 'documents' and public.document_fichier_visible(name));
create policy documents_depot on storage.objects for insert to authenticated
  with check (bucket_id = 'documents' and public.document_fichier_deposable(name));
