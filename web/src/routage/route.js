// Navigation par l'ancre de l'adresse : #/page ou #/page/identifiant.
// La première page de chaque liste est celle par défaut.
export const PAGES = ["accueil", "controles", "dossiers", "vehicules", "vehicule", "preparations",
  "preparation", "factures", "documents", "import", "equipe", "offre-controle"];
export const PAGES_ATELIER = ["atelier", "atelier-preparation", "atelier-factures", "atelier-documents"];

export function lireRoute(ancre, pages = PAGES) {
  const [page, id] = ancre.replace(/^#\/?/, "").split("/");
  if (!pages.includes(page)) return { page: pages[0], id: null };
  return { page, id: id ? decodeURIComponent(id) : null };
}

export function lien(page, id) {
  if (page === "accueil") return "#/";
  return id ? `#/${page}/${encodeURIComponent(id)}` : `#/${page}`;
}
