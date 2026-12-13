// Une page par route : la table choisit, pas de cascade de if.
import Accueil from "./accueil/Accueil.jsx";
import Controles from "./controles/Controles.jsx";
import Dossiers from "./dossiers/Dossiers.jsx";
import Vehicules from "./vehicules/Vehicules.jsx";
import Vehicule from "./vehicule/Vehicule.jsx";
import Import from "./import/Import.jsx";
import Equipe from "./equipe/Equipe.jsx";

export const PAGES_COMPOSANTS = {
  accueil: Accueil, controles: Controles, dossiers: Dossiers, vehicules: Vehicules,
  vehicule: Vehicule, import: Import, equipe: Equipe,
};

export function composantDe(page) {
  return PAGES_COMPOSANTS[page] ?? Accueil;
}
