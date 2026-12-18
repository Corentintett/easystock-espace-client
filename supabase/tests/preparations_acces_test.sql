-- Préparations : cloisonnement en lecture, et accès minimal de l'opérateur.
\ir jeu_preparations.sql
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ begin
  assert (select count(*) from preparations) = 2, 'Camille voit les 2 demandes de A, pas celle de B';
  assert (select count(*) from preparation_photos) = 1, 'Camille voit la photo de A';
  assert (select count(*) from operateurs) = 0, 'un client ne voit pas la liste des opérateurs';
  assert not est_operateur(), 'Camille n''est pas opératrice';
end $$;
reset role;

select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a2');
set role authenticated;
do $$ begin
  assert (select array_agg(plaque) from preparations) = array['HB-907-TR'], 'Sarah (Sud) ne voit que le Sud';
end $$;
reset role;

select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000b1');
set role authenticated;
do $$ begin
  assert (select array_agg(plaque) from preparations) = array['FX-482-KL'], 'B ne voit que sa demande';
  assert (select count(*) from preparation_photos) = 0, 'B ne voit aucune photo de A';
end $$;
reset role;

-- L'opérateur voit toutes les demandes et les noms des espaces, mais rien
-- d'autre : ni véhicules, ni contrôles, ni alertes, ni membres, ni cartes grises.
insert into storage.objects (bucket_id, name) values ('cartes-grises',
  '10000000-0000-0000-0000-00000000000a/30000000-0000-0000-0000-0000000000a1/cg.pdf');
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000e1');
set role authenticated;
do $$ begin
  assert est_operateur(), 'Corentin est opérateur';
  assert (select count(*) from preparations) = 3, 'l''opérateur voit A et B';
  assert (select count(*) from espaces) = 2, 'l''opérateur voit les noms des espaces';
  assert (select count(*) from vehicules) = 0, 'aucun véhicule';
  assert (select count(*) from controles) + (select count(*) from alertes) = 0, 'aucun contrôle ni alerte';
  assert (select count(*) from membres) = 0, 'aucun membre';
  assert (select count(*) from storage.objects) = 0, 'aucune carte grise';
end $$;
reset role;

select pg_temp.en_tant_que('');
set role anon;
do $$ begin
  perform 1 from preparations;
  raise exception 'anon n''aurait pas dû lire preparations';
exception when insufficient_privilege then null;
end $$;
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a1',
  'preparation_complete', current_date, 'Flins', null)$$, 'anon ne demande rien');
reset role;
