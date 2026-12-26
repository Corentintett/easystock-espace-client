# EasyStock — espace client

Site où chaque client d'EasyStock suit les services qu'il a souscrits (colonne
`espaces.services`) :

- **contrôle SIV** (`controle_siv`) : accueil des choses à faire, contrôles faits
  et à venir, dossiers d'alertes jusqu'à leur levée, fiche véhicule ;
- **préparation de véhicules** (`preparation`) : le client demande une
  préparation complète ou un accueil / remise de véhicule (date, lieu,
  commentaire) ; EasyStock planifie, commence, puis valide avec 7 photos
  obligatoires (4 faces, intérieur avant et arrière, compteur) ; ou clôt
  « non réalisée » (véhicule absent, clé indisponible) avec une photo de
  l'emplacement. Un passage pour rien n'est pas facturé ;
- partout : import de la flotte, équipe et accès, et **factures** EasyStock
  (PDF, HT, TTC, payée / à payer), visibles des seuls admins de tout l'espace ;
- partout : **documents** du client déposés par EasyStock (contrat signé,
  avenant, PV de remise de clés, règlement du site, attestation d'assurance,
  autre), visibles des seuls admins de tout l'espace. Le client ne dépose pas ;
  un document déposé reste (pour corriger, on en dépose un nouveau) ;
- **offre du contrôle des cartes grises** : un espace sans `controle_siv` voit
  une entrée « Contrôle des cartes grises » (badge « En plus ») qui mène à la
  présentation, la grille tarifaire et une estimation ; « Je suis intéressé »
  ouvre un mail à EasyStock. Sur la page Import, le dépôt des cartes grises est
  remplacé par un encart vers cette offre ; la page ne parle que de la flotte
  (menu « Importer la flotte », pas d'état des cartes grises). La liste des
  véhicules n'a pas de colonne « Carte grise », et la fiche d'un véhicule
  montre son identité et l'offre, sans rien du SIV. La grille est dans
  `web/src/offre/grille.js`.

Charte : maquette orange du 13/12/2026.

## Ce que prouvent les photos

EasyStock n'a pas la garde des véhicules : le client a les clés, les dépose et
les enlève quand il veut. Une demande porte sur ce que le client déclare, sans
contrôle de présence. Les photos prouvent l'état du véhicule **à l'heure du
constat seulement** (horodatage du serveur) ; le rapport le dit en clair.

## Atelier EasyStock

Un opérateur EasyStock (table `operateurs`) n'est membre d'aucun espace : à la
connexion, il arrive sur l'atelier (`#/atelier`), pensé pour le téléphone. Il
voit les demandes de tous les espaces et le nom des espaces, rien d'autre (ni
véhicules, ni contrôles, ni cartes grises : la plaque est recopiée dans la
demande). Il dépose les factures et les marque payées, à la main, et dépose les
documents des clients (`#/atelier-documents`). On n'ajoute un
opérateur qu'en service_role, depuis l'éditeur SQL de Supabase :

    insert into operateurs (user_id, nom)
    select id, 'Corentin' from auth.users where email = '<adresse de l'opérateur>';

## Cloisonnement

Un espace par client. Le cloisonnement est **dans la base**, pas dans le site :

- lecture : sécurité par ligne sur chaque table ; une personne ne voit que
  son espace, et que son périmètre (un client ou une agence) si elle en a un ;
- écriture : aucune écriture directe ; tout passe par des fonctions qui
  vérifient le rôle (admin, gestionnaire, lecture seule) et le périmètre ;
- fichiers : `<espace>/<véhicule>/<fichier>`, même règle que les tables ;
  photos de préparation sous `<espace>/<véhicule>/preparations/<préparation>/`,
  déposées par l'opérateur seul ; factures sous `<espace>/factures/` et
  documents sous `<espace>/documents/`, déposés par l'opérateur seul.

`supabase/tests/` le vérifie sur un Postgres local : `supabase/tests/lancer.sh`.

## Lancer

    cd web && npm install
    npm test          # tests du site
    npm run demo      # le site sur des données fictives, sans base
                      # (?vue=atelier : la démo côté EasyStock ;
                      #  ?services=preparation : un espace sans contrôle SIV)

Avec une vraie base : `web/.env.local` avec `VITE_SUPABASE_URL` et
`VITE_SUPABASE_ANON_KEY` (clé anon uniquement), puis `npm run dev`.

## Pas encore fait

- Projet Supabase dédié (à créer) ; migrations à y passer.
- Branchement du robot de contrôle (il écrit `controles`, `alertes`,
  `prochain_controle_le` et les certificats, en service_role).
- Lecture automatique des cartes grises déposées (état « en cours de lecture »).
- Règles d'attribution automatique des alertes, archives zip, export des dossiers.
- Préparations : prix non fixés (le contrat 2026-004 les renvoie à Easymove ;
  avenant à faire pour qu'EasyStock les vende) ; aucune notification par mail.

## ATLAS

La migration 21 crée une lecture agrégée de tous les espaces. ATLAS appelle
GET /rest/v1/rpc/atlas_activite avec la clé publique et un en-tête x-atlas
confidentiel de 64 caractères. Seule l’empreinte SHA-256 est conservée dans
atlas_prive.acces. Vider cette table coupe la lecture. Aucun accès aux pièces
ni aux lignes individuelles. Le test atlas_test.sql couvre les droits et les dates.
