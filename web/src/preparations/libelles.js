// Codes des préparations (base) → libellés affichés. Mêmes codes que la base.
import { chercher } from "../commun/libelles.js";

const STATUTS = {
  demandee: { libelle: "Demandée", ton: "gris" },
  planifiee: { libelle: "Planifiée", ton: "violet" },
  en_cours: { libelle: "En cours", ton: "orange" },
  faite: { libelle: "Faite", ton: "vert" },
  non_realisee: { libelle: "Non réalisée", ton: "saumon" },
  refusee: { libelle: "Refusée", ton: "rouge" },
  annulee: { libelle: "Annulée", ton: "gris" },
};
const TYPES_LIBELLES = {
  preparation_complete: "Préparation complète",
  accueil_remise: "Accueil / remise du véhicule",
};
const VUES = {
  avant: "Face avant", arriere: "Face arrière", gauche: "Côté gauche", droite: "Côté droit",
  interieur_avant: "Intérieur avant", interieur_arriere: "Intérieur arrière", compteur: "Compteur",
  emplacement: "Emplacement",
};
const MOTIFS_LIBELLES = { vehicule_absent: "Véhicule absent", cle_indisponible: "Clé indisponible" };

export const statut = chercher(STATUTS, "statut de préparation");
export const typePreparation = chercher(TYPES_LIBELLES, "type de préparation");
export const vue = chercher(VUES, "vue");
export const motifAbsence = chercher(MOTIFS_LIBELLES, "motif");
export const ORDRE_STATUTS = Object.keys(STATUTS);
export const TYPES = Object.keys(TYPES_LIBELLES);
export const MOTIFS = Object.keys(MOTIFS_LIBELLES);
export const VUES_OBLIGATOIRES = Object.keys(VUES).filter((v) => v !== "emplacement");
