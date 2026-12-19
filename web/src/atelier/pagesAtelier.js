// Une page de l'atelier par route : la table choisit.
import ListeAtelier from "./ListeAtelier.jsx";
import FicheAtelier from "./FicheAtelier.jsx";
import FacturesAtelier from "./FacturesAtelier.jsx";
import DocumentsAtelier from "./DocumentsAtelier.jsx";

export const PAGES_ATELIER_COMPOSANTS = {
  atelier: ListeAtelier, "atelier-preparation": FicheAtelier, "atelier-factures": FacturesAtelier,
  "atelier-documents": DocumentsAtelier,
};

export function pageAtelier(page) {
  return PAGES_ATELIER_COMPOSANTS[page] ?? ListeAtelier;
}
