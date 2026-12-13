// Colonnes d'export des contrôles (mêmes informations que le tableau).
import { resultat } from "../commun/libelles.js";
import { dateCourte, heure } from "../commun/formats.js";

export const COLONNES_CONTROLES = [
  { titre: "Plaque", valeur: (c) => c.vehicule.plaque },
  { titre: "Contrôlé le", valeur: (c) => `${dateCourte(c.controle_le)} ${heure(c.controle_le)}` },
  { titre: "Résultat", valeur: (c) => resultat(c.resultat).libelle },
  { titre: "Titulaire au SIV", valeur: (c) => c.titulaire ?? "" },
  { titre: "Prochain contrôle", valeur: (c) => c.vehicule.prochain_controle_le ?? "" },
];
