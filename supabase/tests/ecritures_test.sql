-- Écritures : rôle, périmètre, et rien en direct sur les tables.
\ir jeu_de_donnees.sql
create or replace function pg_temp.doit_refuser(p_sql text, p_raison text) returns void
language plpgsql as $$
begin
  execute p_sql;
  raise exception 'aurait dû être refusé : %', p_raison;
exception when insufficient_privilege or invalid_parameter_value or unique_violation then
  null;
end $$;

select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a2');
set role authenticated;
select alerte_traiter('40000000-0000-0000-0000-0000000000a2', 'en_cours',
  '20000000-0000-0000-0000-0000000000a2', 'Créancier appelé');
select pg_temp.doit_refuser($$select alerte_traiter('40000000-0000-0000-0000-0000000000a1',
  'levee', null, null)$$, 'Sarah hors de son périmètre (Nord)');
select pg_temp.doit_refuser($$select alerte_traiter('40000000-0000-0000-0000-0000000000a2',
  'en_cours', '20000000-0000-0000-0000-0000000000b1', null)$$, 'responsable d''un autre espace');
select pg_temp.doit_refuser($$update alertes set etape = 'levee'$$, 'écriture directe');
select pg_temp.doit_refuser($$select membre_inviter('10000000-0000-0000-0000-00000000000a',
  'x@demo.fr', 'X', 'admin', null)$$, 'une gestionnaire n''invite pas');
select controle_demander('30000000-0000-0000-0000-0000000000a2');
reset role;
do $$ begin
  assert (select etape from alertes where id = '40000000-0000-0000-0000-0000000000a2') = 'en_cours';
  assert (select auteur || ' : ' || texte from notes) = 'Sarah Benali : Créancier appelé';
  assert (select count(*) from demandes_controle) = 1;
end $$;

select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a3');
set role authenticated;
select pg_temp.doit_refuser($$select controle_demander('30000000-0000-0000-0000-0000000000a1')$$,
  'la lecture seule ne demande rien');
reset role;

select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
select alerte_traiter('40000000-0000-0000-0000-0000000000a1', 'levee', null, '');
select membre_inviter('10000000-0000-0000-0000-00000000000a', ' Thomas@Demo.fr ', 'Thomas Petit',
  'gestionnaire', '');
select pg_temp.doit_refuser($$select membre_inviter('10000000-0000-0000-0000-00000000000a',
  'thomas@demo.fr', 'Thomas', 'lecture', null)$$, 'invitation en double');
select pg_temp.doit_refuser($$select membre_modifier('20000000-0000-0000-0000-0000000000a1',
  'lecture', null)$$, 'dernier admin');
select pg_temp.doit_refuser($$select membre_inviter('10000000-0000-0000-0000-00000000000b',
  'y@demo.fr', 'Y', 'admin', null)$$, 'inviter chez un autre loueur');
select carte_grise_deposer('30000000-0000-0000-0000-0000000000a2',
  '10000000-0000-0000-0000-00000000000a/30000000-0000-0000-0000-0000000000a2/cg.pdf');
select pg_temp.doit_refuser($$select carte_grise_deposer('30000000-0000-0000-0000-0000000000a2',
  '10000000-0000-0000-0000-00000000000b/x/cg.pdf')$$, 'fichier rangé chez un autre');
reset role;
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000a4', 'thomas@demo.fr');
do $$ begin
  assert (select levee_le is not null from alertes where id = '40000000-0000-0000-0000-0000000000a1');
  assert (select count(*) from notes) = 1, 'une note vide n''est pas enregistrée';
  assert (select user_id from membres where email = 'thomas@demo.fr')
    = '00000000-0000-0000-0000-0000000000a4', 'Thomas rattaché à sa première connexion';
  assert (select carte_grise_etat from vehicules where plaque = 'HB-907-TR') = 'a_lire';
  assert (select perimetre is null from membres where email = 'thomas@demo.fr');
end $$;

-- Un admin limité à une agence ne gère ni l'équipe ni l'import : il élargirait
-- son propre périmètre, ou toucherait des véhicules qu'il ne voit pas (13/12/2026).
reset role;
insert into auth.users (id, email) values ('00000000-0000-0000-0000-0000000000a5', 'nord@demo.fr');
insert into membres (id, espace_id, user_id, email, nom, role, perimetre) values
  ('20000000-0000-0000-0000-0000000000a5', '10000000-0000-0000-0000-00000000000a',
   '00000000-0000-0000-0000-0000000000a5', 'nord@demo.fr', 'Admin Nord', 'admin', 'Nord');
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a5');
set role authenticated;
select pg_temp.doit_refuser($$select membre_modifier('20000000-0000-0000-0000-0000000000a5',
  'admin', null)$$, 'admin Nord qui retire son propre périmètre');
select pg_temp.doit_refuser($$select membre_inviter('10000000-0000-0000-0000-00000000000a',
  'z@demo.fr', 'Z', 'admin', null)$$, 'admin Nord qui invite un admin sans périmètre');
select pg_temp.doit_refuser($$select flotte_importer('10000000-0000-0000-0000-00000000000a',
  '[{"plaque": "GA-123-AB"}]'::jsonb)$$, 'admin Nord qui importe toute la flotte');
reset role;
do $$ begin
  assert (select perimetre from membres where id = '20000000-0000-0000-0000-0000000000a5') = 'Nord';
  assert (select count(*) from vehicules where sorti_le is not null) = 0;
end $$;
