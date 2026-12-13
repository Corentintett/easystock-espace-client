-- Deux loueurs, quatre personnes, trois véhicules. Inclus par chaque test.
truncate espaces, auth.users, storage.objects cascade;
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-0000000000a1', 'camille@demo.fr'),
  ('00000000-0000-0000-0000-0000000000a2', 'sarah@demo.fr'),
  ('00000000-0000-0000-0000-0000000000a3', 'daf@demo.fr'),
  ('00000000-0000-0000-0000-0000000000b1', 'admin@autre.fr');
insert into espaces (id, nom) values
  ('10000000-0000-0000-0000-00000000000a', 'Loueur Démo SAS'),
  ('10000000-0000-0000-0000-00000000000b', 'Autre Loueur');
insert into membres (id, espace_id, user_id, email, nom, role, perimetre) values
  ('20000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-00000000000a',
   '00000000-0000-0000-0000-0000000000a1', 'camille@demo.fr', 'Camille Martin', 'admin', null),
  ('20000000-0000-0000-0000-0000000000a2', '10000000-0000-0000-0000-00000000000a',
   '00000000-0000-0000-0000-0000000000a2', 'sarah@demo.fr', 'Sarah Benali', 'gestionnaire', 'Sud'),
  ('20000000-0000-0000-0000-0000000000a3', '10000000-0000-0000-0000-00000000000a',
   '00000000-0000-0000-0000-0000000000a3', 'daf@demo.fr', 'Direction financière', 'lecture', null),
  ('20000000-0000-0000-0000-0000000000b1', '10000000-0000-0000-0000-00000000000b',
   '00000000-0000-0000-0000-0000000000b1', 'admin@autre.fr', 'Admin Autre', 'admin', null);
insert into vehicules (id, espace_id, plaque, client, agence, carte_grise_etat) values
  ('30000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-00000000000a',
   'GA-123-AB', 'Transports Rivière', 'Nord', 'prete'),
  ('30000000-0000-0000-0000-0000000000a2', '10000000-0000-0000-0000-00000000000a',
   'HB-907-TR', 'Agence Sud', 'Sud', 'manquante'),
  ('30000000-0000-0000-0000-0000000000b1', '10000000-0000-0000-0000-00000000000b',
   'FX-482-KL', 'Client B', null, 'prete');
insert into controles (espace_id, vehicule_id, resultat, titulaire) values
  ('10000000-0000-0000-0000-00000000000a', '30000000-0000-0000-0000-0000000000a1', 'vole', 'Loueur Démo SAS'),
  ('10000000-0000-0000-0000-00000000000a', '30000000-0000-0000-0000-0000000000a2', 'gage', 'Loueur Démo SAS'),
  ('10000000-0000-0000-0000-00000000000b', '30000000-0000-0000-0000-0000000000b1', 'en_regle', 'Autre Loueur');
insert into alertes (id, espace_id, vehicule_id, type) values
  ('40000000-0000-0000-0000-0000000000a1', '10000000-0000-0000-0000-00000000000a',
   '30000000-0000-0000-0000-0000000000a1', 'vole'),
  ('40000000-0000-0000-0000-0000000000a2', '10000000-0000-0000-0000-00000000000a',
   '30000000-0000-0000-0000-0000000000a2', 'gage');
create or replace function pg_temp.en_tant_que(p_user text) returns void language sql as $$
  select set_config('request.jwt.claim.sub', p_user, false)
$$;
