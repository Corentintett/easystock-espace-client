-- Atelier : transitions de statut, photos obligatoires, constat d'absence,
-- fichiers rangés sous <espace>/<vehicule>/preparations/<preparation>/.
\ir jeu_preparations.sql
create function pg_temp.chemin(p_prep text, p_fichier text) returns text language sql as $$
  select espace_id || '/' || vehicule_id || '/preparations/' || id || '/' || p_fichier
  from preparations where id = p_prep::uuid
$$;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000e1');
set role authenticated;

-- Terminer exige les 7 vues ; la photo doit être dans le dossier de la préparation.
select pg_temp.doit_refuser($$select preparation_terminer('50000000-0000-0000-0000-0000000000a2')$$,
  'il manque 6 vues');
select pg_temp.doit_refuser($$select preparation_photo_ajouter('50000000-0000-0000-0000-0000000000a2',
  'arriere', '10000000-0000-0000-0000-00000000000b/x/preparations/y/arriere.jpg', null)$$,
  'photo rangée ailleurs');
select pg_temp.doit_refuser($$select preparation_photo_ajouter('50000000-0000-0000-0000-0000000000a2',
  'toit', pg_temp.chemin('50000000-0000-0000-0000-0000000000a2', 'toit.jpg'), null)$$, 'vue inconnue');
select preparation_photo_ajouter('50000000-0000-0000-0000-0000000000a2', v,
  pg_temp.chemin('50000000-0000-0000-0000-0000000000a2', v || '.jpg'), now() - interval '5 minutes')
from unnest(array['arriere', 'gauche', 'droite', 'interieur_avant', 'interieur_arriere', 'compteur']) v;
insert into storage.objects (bucket_id, name) values ('preparations',
  pg_temp.chemin('50000000-0000-0000-0000-0000000000a2', 'compteur.jpg'));
select preparation_terminer('50000000-0000-0000-0000-0000000000a2');
select pg_temp.doit_refuser($$select preparation_terminer('50000000-0000-0000-0000-0000000000a2')$$,
  'déjà faite');
select pg_temp.doit_refuser($$select preparation_photo_ajouter('50000000-0000-0000-0000-0000000000a2',
  'avant', pg_temp.chemin('50000000-0000-0000-0000-0000000000a2', 'avant-2.jpg'), null)$$,
  'photo ajoutée après la fin');
do $$ begin
  insert into storage.objects (bucket_id, name) values ('preparations',
    pg_temp.chemin('50000000-0000-0000-0000-0000000000a2', 'apres.jpg'));
  raise exception 'dépôt sur une préparation faite accepté';
exception when insufficient_privilege then null;
end $$;

-- Planifier, commencer ; pas de vue du véhicule avant de commencer.
select pg_temp.doit_refuser($$select preparation_commencer('50000000-0000-0000-0000-0000000000a1')$$,
  'commencer sans planifier');
select pg_temp.doit_refuser($$select preparation_planifier('50000000-0000-0000-0000-0000000000a1',
  current_date - 1)$$, 'planifier dans le passé');
select preparation_planifier('50000000-0000-0000-0000-0000000000a1', current_date + 1);
select pg_temp.doit_refuser($$select preparation_photo_ajouter('50000000-0000-0000-0000-0000000000a1',
  'avant', pg_temp.chemin('50000000-0000-0000-0000-0000000000a1', 'avant.jpg'), null)$$,
  'vue du véhicule avant de commencer');

-- Constat d'absence : photo de l'emplacement obligatoire, motif connu.
select pg_temp.doit_refuser($$select preparation_constater_absence(
  '50000000-0000-0000-0000-0000000000a1', 'vehicule_absent', null)$$, 'sans photo d''emplacement');
select preparation_photo_ajouter('50000000-0000-0000-0000-0000000000a1', 'emplacement',
  pg_temp.chemin('50000000-0000-0000-0000-0000000000a1', 'emplacement.jpg'), null);
select pg_temp.doit_refuser($$select preparation_constater_absence(
  '50000000-0000-0000-0000-0000000000a1', 'pluie', null)$$, 'motif inconnu');
select preparation_constater_absence('50000000-0000-0000-0000-0000000000a1', 'vehicule_absent',
  ' Place B12 vide ');

-- Refus : motif obligatoire, distinct du constat d'absence.
select pg_temp.doit_refuser($$select preparation_refuser('50000000-0000-0000-0000-0000000000b1',
  ' ')$$, 'refus sans motif');
select preparation_refuser('50000000-0000-0000-0000-0000000000b1', 'Hors des créneaux du site');
reset role;
do $$ begin
  assert (select statut || '|' || operateur || '|' || (cloturee_le is not null)::text
    from preparations where id = '50000000-0000-0000-0000-0000000000a2') = 'faite|Corentin|true';
  assert (select count(*) from preparation_photos
    where preparation_id = '50000000-0000-0000-0000-0000000000a2') = 7;
  assert (select statut || '|' || motif_non_realisation || '|' || motif from preparations
    where id = '50000000-0000-0000-0000-0000000000a1') = 'non_realisee|vehicule_absent|Place B12 vide';
  assert (select statut || '|' || motif from preparations
    where id = '50000000-0000-0000-0000-0000000000b1') = 'refusee|Hors des créneaux du site';
end $$;

-- Le client voit le constat et sa photo, peut redemander en reprenant la
-- demande non réalisée ; pas une demande faite.
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
do $$ begin
  assert (select count(*) from preparation_photos where vue = 'emplacement') = 1;
  assert (select count(*) from storage.objects where bucket_id = 'preparations') = 1,
    'Camille lit la photo du compteur';
end $$;
select preparation_demander('30000000-0000-0000-0000-0000000000a1', 'preparation_complete',
  current_date + 3, 'Flins', 'Clé à l''accueil', '50000000-0000-0000-0000-0000000000a1');
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a2',
  'preparation_complete', current_date, 'Flins', null, '50000000-0000-0000-0000-0000000000a2')$$,
  'reprendre une préparation faite');
reset role;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000b1');
set role authenticated;
do $$ begin
  assert (select count(*) from storage.objects) = 0, 'B ne voit pas les photos de A';
  assert (select statut from preparations) = 'refusee', 'B voit son refus';
end $$;
reset role;
