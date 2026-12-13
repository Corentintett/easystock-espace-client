# EasyStock — espace client

Site où chaque loueur client suit le contrôle de ses cartes grises auprès du
SIV : accueil des choses à faire, contrôles faits et à venir, dossiers
d'alertes jusqu'à leur levée, fiche véhicule, import de la flotte et des
cartes grises, équipe et accès. Charte : maquette orange du 13/12/2026.

## Cloisonnement

Un espace par client. Le cloisonnement est **dans la base**, pas dans le site :

- lecture : sécurité par ligne sur chaque table ; une personne ne voit que
  son espace, et que son périmètre (un client ou une agence) si elle en a un ;
- écriture : aucune écriture directe ; tout passe par des fonctions qui
  vérifient le rôle (admin, gestionnaire, lecture seule) et le périmètre ;
- fichiers : `<espace>/<véhicule>/<fichier>`, même règle que les tables.

`supabase/tests/` le vérifie sur un Postgres local : `supabase/tests/lancer.sh`.

## Lancer

    cd web && npm install
    npm test          # tests du site
    npm run demo      # le site sur des données fictives, sans base

Avec une vraie base : `web/.env.local` avec `VITE_SUPABASE_URL` et
`VITE_SUPABASE_ANON_KEY` (clé anon uniquement), puis `npm run dev`.

## Pas encore fait

- Projet Supabase dédié (à créer) ; migrations à y passer.
- Branchement du robot de contrôle (il écrit `controles`, `alertes`,
  `prochain_controle_le` et les certificats, en service_role).
- Lecture automatique des cartes grises déposées (état « en cours de lecture »).
- Règles d'attribution automatique des alertes, archives zip, export des dossiers.
