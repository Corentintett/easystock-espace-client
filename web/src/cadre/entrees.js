// Entrées du menu selon le rôle, le périmètre et les services de l'espace.
// Un espace sans services connus n'a que le contrôle SIV (le premier service).
const TOUS = ["admin", "gestionnaire", "lecture"];
const SIV = ["controle_siv"];
const PARTOUT = ["controle_siv", "preparation"];

const ENTREES = [
  { page: "accueil", libelle: "Accueil", roles: TOUS, services: SIV },
  { page: "controles", libelle: "Contrôles", roles: TOUS, services: SIV },
  { page: "dossiers", libelle: "Résultats et dossiers", roles: TOUS, services: SIV },
  { page: "preparations", libelle: "Préparations", roles: TOUS, services: ["preparation"], aussi: ["preparation"] },
  { page: "vehicules", libelle: "Véhicules", roles: TOUS, services: PARTOUT, aussi: ["vehicule"] },
  { page: "factures", libelle: "Factures", roles: ["admin"], services: PARTOUT, toutEspace: true },
  { page: "documents", libelle: "Documents", roles: ["admin"], services: PARTOUT, toutEspace: true },
  { page: "import", libelle: "Importer flotte et CG", sansSiv: "Importer la flotte", roles: ["admin", "gestionnaire"], services: PARTOUT },
  { page: "equipe", libelle: "Équipe et accès", roles: ["admin"], services: PARTOUT },
  { page: "offre-controle", libelle: "Contrôle des cartes grises", badge: "En plus", roles: TOUS, sansService: "controle_siv" },
];

// Une entrée d'offre (sansService) ne se montre qu'aux espaces qui n'ont pas ce service.
const servicePermis = (e, services) => (e.sansService
  ? !services.includes(e.sansService)
  : e.services.some((s) => services.includes(s)));

// Sans contrôle SIV, une entrée peut porter un libellé sans les cartes grises (sansSiv).
const libelleSelon = (e, services) => (e.sansSiv && !services.includes("controle_siv") ? { ...e, libelle: e.sansSiv } : e);

export function entreesVisibles(membre) {
  const services = membre.espace.services ?? SIV;
  return ENTREES.filter((e) => e.roles.includes(membre.role)
    && servicePermis(e, services)
    && (!e.toutEspace || !membre.perimetre))
    .map((e) => libelleSelon(e, services));
}

export function pageAffichee(page, entrees) {
  const permise = entrees.some((e) => e.page === page || e.aussi?.includes(page));
  return permise ? page : entrees[0].page;
}
