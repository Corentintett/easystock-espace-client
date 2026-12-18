// Ce que le client lit en tête du rapport, selon le statut : une fonction par
// statut, choisie dans une table.
import { heure, jour } from "../commun/formats.js";
import { motifAbsence, statut } from "./libelles.js";

const quand = (date) => `${jour(date)} à ${heure(date)}`;
const phrase = (texte) => (texte ? `${texte.replace(/\.$/, "")}. ` : "");

const ISSUES = {
  demandee: (p) => ({ ton: "", titre: `Demande reçue, pour le ${jour(p.souhaitee_le)}`, texte: "EasyStock va planifier le passage." }),
  planifiee: (p) => ({ ton: "", titre: `Passage prévu le ${jour(p.planifiee_le)}`, texte: "Laissez le véhicule et sa clé au lieu indiqué." }),
  en_cours: () => ({ ton: "", titre: "Préparation en cours", texte: "Les photos arrivent au fur et à mesure." }),
  faite: (p) => ({ ton: "succes", titre: `Préparation faite le ${quand(p.cloturee_le)}`, texte: `Par ${p.operateur}, EasyStock.` }),
  non_realisee: (p) => ({
    ton: "erreur", titre: `${motifAbsence(p.motif_non_realisation)} au passage du ${quand(p.cloturee_le)}`,
    texte: `${phrase(p.motif)}Ce passage n'est pas facturé ; vous pouvez redemander la préparation.`,
  }),
  refusee: (p) => ({ ton: "erreur", titre: `Demande refusée : ${p.motif}`, texte: "Rien n'est facturé." }),
  annulee: (p) => ({ ton: "", titre: `Demande annulée le ${jour(p.cloturee_le)}`, texte: "Rien n'est facturé." }),
};

export function issueDe(preparation) {
  statut(preparation.statut);
  return ISSUES[preparation.statut](preparation);
}

export function mentionGarde(heureDuConstat) {
  if (!heureDuConstat) return null;
  return `Ces photos montrent l'état du véhicule le ${quand(heureDuConstat)}, au moment du constat. `
    + "EasyStock n'a pas la garde du véhicule : rien n'est garanti après cette heure, le véhicule pouvant être déplacé ou utilisé par vos équipes.";
}
