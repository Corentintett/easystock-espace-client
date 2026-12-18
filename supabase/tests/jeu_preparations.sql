-- Préparations : un opérateur EasyStock, des demandes chez A (Nord, Sud) et chez B,
-- et un véhicule de B sans demande. Inclus par les tests de préparations et factures.
\ir jeu_de_donnees.sql
update espaces set services = '{controle_siv,preparation}'
  where id = '10000000-0000-0000-0000-00000000000a';
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000e1', 'atelier@easystock.fr');
insert into operateurs (user_id, nom) values ('00000000-0000-0000-0000-0000000000e1', 'Corentin');
insert into vehicules (id, espace_id, plaque, client) values
  ('30000000-0000-0000-0000-0000000000b2', '10000000-0000-0000-0000-00000000000b',
   'HC-640-BN', 'Client B');
insert into preparations (id, espace_id, vehicule_id, plaque, type, souhaitee_le, lieu,
  statut, demandee_par) values
  ('50000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-00000000000a',
   '30000000-0000-0000-0000-0000000000a1', 'GA-123-AB', 'preparation_complete',
   current_date + 1, 'Flins, allée B', 'demandee', '00000000-0000-0000-0000-0000000000a1'),
  ('50000000-0000-0000-0000-0000000000a2', '10000000-0000-0000-0000-00000000000a',
   '30000000-0000-0000-0000-0000000000a2', 'HB-907-TR', 'preparation_complete',
   current_date, 'Flins', 'en_cours', '00000000-0000-0000-0000-0000000000a2'),
  ('50000000-0000-0000-0000-0000000000b1', '10000000-0000-0000-0000-00000000000b',
   '30000000-0000-0000-0000-0000000000b1', 'FX-482-KL', 'accueil_remise',
   current_date, 'Flins', 'planifiee', '00000000-0000-0000-0000-0000000000b1');
insert into preparation_photos (espace_id, preparation_id, vue, chemin) values
  ('10000000-0000-0000-0000-00000000000a', '50000000-0000-0000-0000-0000000000a2', 'avant',
   '10000000-0000-0000-0000-00000000000a/30000000-0000-0000-0000-0000000000a2/preparations/50000000-0000-0000-0000-0000000000a2/avant-1.jpg');

create or replace function pg_temp.doit_refuser(p_sql text, p_raison text) returns void
language plpgsql as $$
begin
  execute p_sql;
  raise exception 'aurait dû être refusé : %', p_raison;
exception when insufficient_privilege or invalid_parameter_value or unique_violation
  or no_data_found or check_violation then
  null;
end $$;
