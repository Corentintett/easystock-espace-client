-- Factures : déposées par l'opérateur, lues par les seuls admins de tout l'espace,
-- liées à des préparations faites du même espace, rangées sous <espace>/factures/.
\ir jeu_preparations.sql
update preparations set statut = 'faite' where id = '50000000-0000-0000-0000-0000000000a2';
update preparations set statut = 'non_realisee' where id = '50000000-0000-0000-0000-0000000000a1';
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000a5', 'nord@demo.fr');
insert into membres (espace_id, user_id, email, nom, role, perimetre) values
  ('10000000-0000-0000-0000-00000000000a', '00000000-0000-0000-0000-0000000000a5',
   'nord@demo.fr', 'Admin Nord', 'admin', 'Nord');
create function pg_temp.deposer(p_numero text, p_ht numeric, p_ttc numeric, p_chemin text,
  p_preps uuid[]) returns uuid language sql as $$
  select facture_deposer('10000000-0000-0000-0000-00000000000a', p_numero, current_date,
    p_ht, p_ttc, p_chemin, p_preps)
$$;

select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000e1');
set role authenticated;
create temp table f1 as select pg_temp.deposer('F-2026-001', 100, 120,
  '10000000-0000-0000-0000-00000000000a/factures/F-2026-001.pdf',
  array['50000000-0000-0000-0000-0000000000a2'::uuid]) id;
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-001', 50, 60,
  '10000000-0000-0000-0000-00000000000a/factures/bis.pdf', null)$$, 'numéro en double');
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-002', 50, 60,
  '10000000-0000-0000-0000-00000000000a/factures/2.pdf',
  array['50000000-0000-0000-0000-0000000000a2'::uuid])$$, 'préparation déjà facturée');
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-002', 50, 60,
  '10000000-0000-0000-0000-00000000000a/factures/2.pdf',
  array['50000000-0000-0000-0000-0000000000a1'::uuid])$$, 'préparation non réalisée');
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-002', 50, 60,
  '10000000-0000-0000-0000-00000000000a/factures/2.pdf',
  array['50000000-0000-0000-0000-0000000000b1'::uuid])$$, 'préparation d''un autre espace');
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-002', 50, 60,
  '10000000-0000-0000-0000-00000000000b/factures/2.pdf', null)$$, 'PDF rangé chez B');
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-002', 50, 40,
  '10000000-0000-0000-0000-00000000000a/factures/2.pdf', null)$$, 'TTC inférieur au HT');
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-002', 0, 0,
  '10000000-0000-0000-0000-00000000000a/factures/2.pdf', null)$$, 'montant nul');
select pg_temp.doit_refuser($$select pg_temp.deposer(' ', 50, 60,
  '10000000-0000-0000-0000-00000000000a/factures/2.pdf', null)$$, 'numéro vide');
insert into storage.objects (bucket_id, name) values ('factures',
  '10000000-0000-0000-0000-00000000000a/factures/F-2026-001.pdf');
do $$ begin
  insert into storage.objects (bucket_id, name) values ('factures',
    '10000000-0000-0000-0000-00000000000a/autre/x.pdf');
  raise exception 'PDF hors du dossier factures accepté';
exception when insufficient_privilege then null;
end $$;
select pg_temp.doit_refuser($$select facture_marquer_payee((select id from f1), current_date + 1)$$,
  'payée dans le futur');
select facture_marquer_payee((select id from f1), current_date);
select pg_temp.doit_refuser($$select facture_marquer_payee((select id from f1), current_date)$$,
  'déjà payée');
reset role;

-- Camille, admin de tout l'espace, voit la facture, son lien et son PDF.
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ begin
  assert (select numero || '|' || statut || '|' || montant_ttc from factures)
    = 'F-2026-001|payee|120.00', 'Camille voit sa facture payée';
  assert (select count(*) from facture_preparations) = 1, 'et la préparation facturée';
  assert (select count(*) from storage.objects where bucket_id = 'factures') = 1, 'et le PDF';
end $$;
select pg_temp.doit_refuser($$select pg_temp.deposer('F-2026-003', 1, 1,
  '10000000-0000-0000-0000-00000000000a/factures/3.pdf', null)$$, 'un client ne dépose pas');
select pg_temp.doit_refuser($$select facture_marquer_payee((select id from f1), current_date)$$,
  'un client ne marque pas payée');
do $$ begin
  insert into storage.objects (bucket_id, name) values ('factures',
    '10000000-0000-0000-0000-00000000000a/factures/faux.pdf');
  raise exception 'dépôt de PDF par un client accepté';
exception when insufficient_privilege then null;
end $$;
reset role;

-- Ni la lecture seule, ni la gestionnaire, ni l'admin limité au Nord, ni B.
create function pg_temp.ne_voit_rien(p_user text) returns void language plpgsql as $$
begin
  perform pg_temp.en_tant_que(p_user);
  set local role authenticated;
  assert (select count(*) from factures) + (select count(*) from facture_preparations)
    + (select count(*) from storage.objects where bucket_id = 'factures') = 0, p_user;
  reset role;
end $$;
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000a3');
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000a2');
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000a5');
select pg_temp.ne_voit_rien('00000000-0000-0000-0000-0000000000b1');
