// Navigation par l'ancre de l'adresse : #/page ou #/page/identifiant.
export const PAGES = ["accueil", "controles", "dossiers", "vehicules", "vehicule", "import", "equipe"];

export function lireRoute(ancre) {
  const [page, id] = ancre.replace(/^#\/?/, "").split("/");
  if (!PAGES.includes(page)) return { page: "accueil", id: null };
  return { page, id: id ? decodeURIComponent(id) : null };
}

export function lien(page, id) {
  if (page === "accueil") return "#/";
  return id ? `#/${page}/${encodeURIComponent(id)}` : `#/${page}`;
}
