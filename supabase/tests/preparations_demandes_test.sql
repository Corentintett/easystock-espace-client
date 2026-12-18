-- Demandes du client : rôle, périmètre, service souscrit, saisie, annulation.
\ir jeu_preparations.sql
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a2');
set role authenticated;
create temp table demande_sarah as select preparation_demander(
  '30000000-0000-0000-0000-0000000000a2', 'accueil_remise', current_date + 2,
  ' Flins, quai 3 ', '  ') id;
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a1',
  'preparation_complete', current_date, 'Flins', null)$$, 'Sarah hors de son périmètre (Nord)');
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a2',
  'preparation_complete', current_date - 1, 'Flins', null)$$, 'date passée');
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a2',
  'preparation_complete', current_date, '  ', null)$$, 'lieu vide');
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a2',
  'vidange', current_date, 'Flins', null)$$, 'type inconnu');
select pg_temp.doit_refuser($$insert into preparations (espace_id, vehicule_id, plaque, type,
  souhaitee_le, lieu, demandee_par) values ('10000000-0000-0000-0000-00000000000a',
  '30000000-0000-0000-0000-0000000000a2', 'HB-907-TR', 'preparation_complete', current_date,
  'Flins', auth.uid())$$, 'écriture directe');
select pg_temp.doit_refuser($$select preparation_planifier('50000000-0000-0000-0000-0000000000a2',
  current_date)$$, 'un client ne planifie pas');
select pg_temp.doit_refuser($$select preparation_terminer('50000000-0000-0000-0000-0000000000a2')$$,
  'un client ne termine pas');
select pg_temp.doit_refuser($$select preparation_constater_absence(
  '50000000-0000-0000-0000-0000000000a2', 'vehicule_absent', null)$$, 'un client ne constate pas');
select preparation_annuler((select id from demande_sarah));
select pg_temp.doit_refuser($$select preparation_annuler('50000000-0000-0000-0000-0000000000a2')$$,
  'une préparation en cours ne s''annule pas');
reset role;
do $$ begin
  assert (select statut from preparations p join demande_sarah d using (id)) = 'annulee';
  assert (select lieu || '|' || plaque || '|' || (commentaire is null)::text
    from preparations p join demande_sarah d using (id)) = 'Flins, quai 3|HB-907-TR|true',
    'lieu nettoyé, plaque recopiée, commentaire vide ramené à rien';
end $$;

-- La lecture seule ne demande rien ; un espace sans le service non plus.
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a3');
set role authenticated;
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a1',
  'preparation_complete', current_date, 'Flins', null)$$, 'la lecture seule ne demande rien');
reset role;
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000b1');
set role authenticated;
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000b2',
  'preparation_complete', current_date, 'Flins', null)$$, 'B n''a pas souscrit la préparation');
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a1',
  'preparation_complete', current_date, 'Flins', null)$$, 'B sur un véhicule de A');
select pg_temp.doit_refuser($$select preparation_annuler('50000000-0000-0000-0000-0000000000a1')$$,
  'B annule une demande de A');
reset role;

-- Un véhicule sorti du parc ne se prépare plus.
update vehicules set sorti_le = current_date where id = '30000000-0000-0000-0000-0000000000a1';
select pg_temp.en_tant_que('00000000-0000-0000-0000-0000000000a1');
set role authenticated;
select pg_temp.doit_refuser($$select preparation_demander('30000000-0000-0000-0000-0000000000a1',
  'preparation_complete', current_date, 'Flins', null)$$, 'véhicule sorti du parc');
reset role;
do $$ begin
  assert (select count(*) from preparations) = 4, 'seule la demande de Sarah a été ajoutée';
end $$;
