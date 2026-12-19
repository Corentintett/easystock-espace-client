// Règles des documents du client : libellés et accès. La base fait foi pour
// l'accès ; ces règles ne servent qu'à ne pas montrer une page que la base laisserait vide.
import { chercher } from "../commun/libelles.js";

const TYPES = {
  contrat: "Contrat",
  avenant: "Avenant",
  pv_remise_cles: "PV de remise de clés",
  reglement_site: "Règlement du site",
  attestation_assurance: "Attestation d'assurance",
  autre: "Autre",
};

export const TYPES_DOCUMENT = Object.keys(TYPES);
export const typeDocument = chercher(TYPES, "type de document");

export function peutVoirDocuments(membre) {
  return membre.role === "admin" && !membre.perimetre;
}
