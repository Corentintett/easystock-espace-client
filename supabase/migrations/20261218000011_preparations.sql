-- Préparations de véhicules. EasyStock n'a pas la garde des véhicules : le
-- client les dépose et les enlève seul. Une demande porte sur ce qu'il déclare
-- (véhicule, date, lieu), sans contrôle de présence. La plaque et le modèle sont
-- recopiés : le rapport reste lisible, et l'opérateur n'a pas accès aux véhicules.

create table preparations (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  vehicule_id uuid not null references vehicules on delete cascade,
  plaque text not null,
  modele text,
  type text not null check (type in ('preparation_complete', 'accueil_remise')),
  souhaitee_le date not null,
  lieu text not null check (length(trim(lieu)) > 0),
  commentaire text,
  statut text not null default 'demandee' check (statut in ('demandee', 'planifiee',
    'en_cours', 'faite', 'refusee', 'annulee', 'non_realisee')),
  demandee_par uuid not null,
  demandee_le timestamptz not null default now(),
  planifiee_le date,
  commencee_le timestamptz,
  cloturee_le timestamptz,
  operateur text,
  motif text,
  motif_non_realisation text
    check (motif_non_realisation in ('vehicule_absent', 'cle_indisponible')),
  reprend_id uuid references preparations on delete set null
);
create index on preparations (espace_id, demandee_le desc);
create index on preparations (statut, souhaitee_le);

-- Horodatage serveur (deposee_le) qui fait foi ; prise_le vient de l'appareil.
create table preparation_photos (
  id uuid primary key default gen_random_uuid(),
  espace_id uuid not null references espaces on delete cascade,
  preparation_id uuid not null references preparations on delete cascade,
  vue text not null check (vue in ('avant', 'arriere', 'gauche', 'droite',
    'interieur_avant', 'interieur_arriere', 'compteur', 'emplacement')),
  chemin text not null unique,
  prise_le timestamptz,
  deposee_le timestamptz not null default now(),
  deposee_par text
);
create index on preparation_photos (preparation_id);

create function vues_obligatoires() returns text[] language sql immutable as $$
  select array['avant', 'arriere', 'gauche', 'droite', 'interieur_avant',
    'interieur_arriere', 'compteur']
$$;

alter table preparations enable row level security;
alter table preparation_photos enable row level security;
revoke all on preparations, preparation_photos from anon, authenticated;
grant select on preparations, preparation_photos to authenticated;

-- Le client : les véhicules de son périmètre. L'opérateur : toutes.
create policy lecture on preparations for select to authenticated
  using (est_operateur() or exists (select 1 from vehicules v where v.id = vehicule_id));
create policy lecture on preparation_photos for select to authenticated
  using (exists (select 1 from preparations p where p.id = preparation_id));
