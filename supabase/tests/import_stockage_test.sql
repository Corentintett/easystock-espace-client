-- Import de flotte et fichiers.
\ir jeu_de_donnees.sql
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
create temp table resultat as select flotte_importer('10000000-0000-0000-0000-00000000000a',
  '[{"plaque":"ga-123-ab","client":"Transports Rivière","agence":"Nord"},
    {"plaque":"HC-640-BN","modele":"Clio","date_premiere_immatriculation":"2023-03-14"},
    {"plaque":"HC-640-BN"}, {"plaque":"1234 AB 75"}]'::jsonb) r;
do $$ begin
  assert (select r from resultat) = '{"ajoutes":1,"mis_a_jour":1,"sortis":1,"refuses":2}'::jsonb,
    (select r::text from resultat);
end $$;
insert into storage.objects (bucket_id, name) values ('cartes-grises',
  '10000000-0000-0000-0000-00000000000a/30000000-0000-0000-0000-0000000000a1/cg.pdf');
do $$ begin
  insert into storage.objects (bucket_id, name) values ('cartes-grises',
    '10000000-0000-0000-0000-00000000000b/30000000-0000-0000-0000-0000000000b1/cg.pdf');
  raise exception 'dépôt chez un autre loueur accepté';
exception when insufficient_privilege then null;
end $$;
reset role;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000b1');
set role authenticated;
do $$ begin
  assert (select count(*) from storage.objects) = 0, 'B ne voit pas les fichiers de A';
  assert (select count(*) from vehicules) = 1, 'l''import de A ne touche pas B';
end $$;
reset role;
do $$ begin
  assert (select sorti_le from vehicules where plaque = 'HB-907-TR') = current_date;
  assert (select modele from vehicules where plaque = 'HC-640-BN') = 'Clio';
end $$;
