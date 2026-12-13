-- Cloisonnement en lecture : espace, périmètre, anonyme.
\ir jeu_de_donnees.sql
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ begin
  assert (select count(*) from vehicules) = 2, 'l''admin A voit ses 2 véhicules, pas celui de B';
  assert (select count(*) from espaces) = 1, 'l''admin A ne voit que son espace';
  assert (select count(*) from membres) = 3, 'l''admin A ne voit que son équipe';
  assert (select count(*) from controles) = 2, 'contrôles de B invisibles';
end $$;
reset role;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a2');
set role authenticated;
do $$ begin
  assert (select array_agg(plaque) from vehicules) = array['HB-907-TR'], 'Sarah (Sud) ne voit que le Sud';
  assert (select count(*) from alertes) = 1, 'Sarah ne voit que l''alerte du Sud';
  assert (select count(*) from controles) = 1, 'Sarah ne voit que le contrôle du Sud';
  assert (espace_synthese('10000000-0000-0000-0000-00000000000a')->>'vehicules')::int = 1,
    'la synthèse de Sarah compte son périmètre';
end $$;
reset role;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000b1');
set role authenticated;
do $$ begin
  assert (espace_synthese('10000000-0000-0000-0000-00000000000a')->>'vehicules')::int = 0,
    'B ne compte rien chez A';
  assert (select count(*) from alertes) = 0, 'B ne voit aucune alerte de A';
end $$;
reset role;
select pg_temp.en_tant_que('');
set role anon;
do $$ begin
  perform 1 from vehicules;
  raise exception 'anon n''aurait pas dû lire vehicules';
exception when insufficient_privilege then null;
end $$;
reset role;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ declare s jsonb := espace_synthese('10000000-0000-0000-0000-00000000000a'); begin
  assert (s->>'vehicules')::int = 2 and (s->>'alertes_ouvertes')::int = 2, s::text;
  assert (s->'nuit'->>'vole')::int = 1 and (s->'papiers'->>'manquante')::int = 1, s::text;
end $$;
reset role;
