-- Documents du client (contrat, PV de remise de clés…) : déposés par l'opérateur,
-- lus par les seuls admins de tout l'espace, rangés sous <espace>/documents/.
\ir jeu_preparations.sql
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000a5', 'nord@demo.fr');
insert into membres (espace_id, user_id, email, nom, role, perimetre) values
  ('10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a5',
   'nord@demo.fr', 'Admin Nord', 'admin', 'Nord');
create function pg_temp.deposer(p_type text, p_titre text, p_date date, p_chemin text)
  returns uuid language sql as $$
  select document_deposer('10000000-0000-0000-0000-00000000000a', p_type, p_titre, p_date, p_chemin)
$$;

-- L'opérateur dépose le contrat signé et le PV ; les saisies fausses sont refusées.
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000e1');
set role authenticated;
select pg_temp.deposer('contrat', ' Contrat 2026-004 signé ', current_date,
  '10000000-0000-0000-0000-00000000000a/documents/contrat-2026-004.pdf');
select pg_temp.deposer('pv_remise_cles', 'PV de remise des clés', current_date - 2,
  '10000000-0000-0000-0000-00000000000a/documents/pv-cles.pdf');
select pg_temp.doit_refuser($$select pg_temp.deposer('facture', 'X', current_date,
  '10000000-0000-0000-0000-00000000000a/documents/x.pdf')$$, 'type hors liste');
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', '  ', current_date,
  '10000000-0000-0000-0000-00000000000a/documents/x.pdf')$$, 'titre vide');
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', 'X', current_date + 1,
  '10000000-0000-0000-0000-00000000000a/documents/x.pdf')$$, 'date dans le futur');
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', 'X', null,
  '10000000-0000-0000-0000-00000000000a/documents/x.pdf')$$, 'date absente');
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', 'X', current_date,
  '10000000-0000-0000-0000-00000000000b/documents/x.pdf')$$, 'PDF rangé chez B');
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', 'X', current_date,
  '10000000-0000-0000-0000-00000000000a/factures/x.pdf')$$, 'PDF hors du dossier documents');
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', 'X', current_date,
  '10000000-0000-0000-0000-00000000000a/documents/pv-cles.pdf')$$, 'chemin déjà utilisé');
insert into storage.objects (bucket_id, name) values ('documents',
  '10000000-0000-0000-0000-00000000000a/documents/contrat-2026-004.pdf');
do $$ begin
  insert into storage.objects (bucket_id, name) values ('documents',
    '10000000-0000-0000-0000-00000000000a/autre/x.pdf');
  raise exception 'PDF hors du dossier documents accepté';
exception when insufficient_privilege then null;
end $$;
do $$ begin
  insert into documents (espace_id, type, titre, date_document, chemin, deposee_par)
  values ('10000000-0000-0000-0000-00000000000a', 'autre', 'X', current_date,
    '10000000-0000-0000-0000-00000000000a/documents/direct.pdf', 'Corentin');
  raise exception 'écriture directe dans la table acceptée';
exception when insufficient_privilege then null;
end $$;
reset role;

-- Camille, admin de tout l'espace, voit ses deux documents, le titre nettoyé, et le PDF.
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ begin
  assert (select string_agg(type || '|' || titre || '|' || deposee_par, ', ' order by date_document desc)
    from documents) = 'contrat|Contrat 2026-004 signé|Corentin, pv_remise_cles|PV de remise des clés|Corentin',
    'Camille voit le contrat et le PV';
  assert (select count(*) from storage.objects where bucket_id = 'documents') = 1, 'et le PDF';
end $$;
select pg_temp.doit_refuser($$select pg_temp.deposer('autre', 'X', current_date,
  '10000000-0000-0000-0000-00000000000a/documents/client.pdf')$$, 'un client ne dépose pas');
do $$ begin
  insert into storage.objects (bucket_id, name) values ('documents',
    '10000000-0000-0000-0000-00000000000a/documents/faux.pdf');
  raise exception 'dépôt de PDF par un client accepté';
exception when insufficient_privilege then null;
end $$;
do $$ begin
  perform document_valider('10000000-0000-0000-0000-00000000000a', 'autre', 'X', current_date,
    '10000000-0000-0000-0000-00000000000a/documents/x.pdf');
  raise exception 'fonction interne appelable depuis le site';
exception when insufficient_privilege then null;
end $$;
reset role;

-- Ni la lecture seule, ni la gestionnaire, ni l'admin limité au Nord, ni B.
create function pg_temp.ne_voit_rien(p_user text) returns void language plpgsql as $$
begin
  perform pg_temp.en_tant_que(p_user);
  set local role authenticated;
  assert (select count(*) from documents)
    + (select count(*) from storage.objects where bucket_id = 'documents') = 0, p_user;
  reset role;
end $$;
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000a3');
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000a2');
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000a5');
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000b1');
