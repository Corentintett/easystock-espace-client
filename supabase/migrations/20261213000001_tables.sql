-- Espace client EasyStock : un espace par client loueur, cloisonné.
-- Les lectures passent par la sécurité par ligne (02_acces), les écritures
-- par des fonctions contrôlées (03_ecritures). Le robot écrit en service_role.

create table espaces (
  id uuid primary key default gen_random_uuid(),
  nom text not null check (length(trim(nom)) > 0),
  cree_le timestamptz not null default now()
);

create table membres (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  user_id uuid,
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  nom text not null,
  role text not null check (role in ('admin', 'gestionnaire', 'lecture')),
  perimetre text,
  invite_le timestamptz not null default now(),
  derniere_visite timestamptz,
  unique (espace_id, email)
);
create index on membres (user_id);
create index on membres (lower(email));

create table vehicules (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  plaque text not null check (plaque ~ '^[A-Z]{2}-[0-9]{3}-[A-Z]{2}$'),
  modele text,
  client text,
  agence text,
  date_premiere_immatriculation date,
  carte_grise_chemin text,
  carte_grise_etat text not null default 'manquante'
    check (carte_grise_etat in ('manquante', 'a_lire', 'illisible', 'autre_vehicule', 'prete')),
  carte_grise_note text,
  prochain_controle_le date,
  sorti_le date,
  unique (espace_id, plaque)
);

create table controles (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  vehicule_id uuid not null references vehicules on delete cascade,
  controle_le timestamptz not null default now(),
  resultat text not null check (resultat in (
    'en_regle', 'vole', 'titulaire_change', 'gage', 'procedure_ve',
    'immobilisation', 'sans_reponse')),
  titulaire text,
  certificat_chemin text
);
create index on controles (vehicule_id, controle_le desc);
create index on controles (espace_id, controle_le desc);

create table alertes (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  vehicule_id uuid not null references vehicules on delete cascade,
  type text not null check (type in (
    'vole', 'titulaire_change', 'gage', 'procedure_ve', 'immobilisation')),
  etape text not null default 'nouvelle'
    check (etape in ('nouvelle', 'en_cours', 'attente_siv', 'levee')),
  responsable_id uuid references membres on delete set null,
  ouverte_le timestamptz not null default now(),
  levee_le timestamptz
);
create index on alertes (espace_id, etape);

create table notes (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  alerte_id uuid not null references alertes on delete cascade,
  auteur text not null,
  texte text not null check (length(trim(texte)) > 0),
  cree_le timestamptz not null default now()
);

create table demandes_controle (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  vehicule_id uuid not null references vehicules on delete cascade,
  demandee_par uuid not null,
  demandee_le timestamptz not null default now(),
  traitee_le timestamptz
);
