// Lecture de la situation d'un véhicule pour sa fiche.
import { dateCourte } from "../commun/formats.js";

export function alerteCourante(alertes) {
  return alertes.find((a) => a.etape !== "levee") ?? null;
}

export function comparaisonTitulaire(controles) {
  if (controles.length < 2) return null;
  const [dernier, precedent] = controles;
  return {
    avant: { date: dateCourte(precedent.controle_le), titulaire: precedent.titulaire ?? "inconnu" },
    maintenant: { date: dateCourte(dernier.controle_le), titulaire: dernier.titulaire ?? "inconnu" },
  };
}

const dateFr = (iso) => iso?.split("-").reverse().join("/");

export function descriptionVehicule(v) {
  const date = dateFr(v.date_premiere_immatriculation);
  const morceaux = [
    v.modele ?? "Modèle inconnu",
    date && `1re immatriculation ${date}`,
    v.client && `client ${v.client}`,
    v.sorti_le && `sorti du parc le ${dateFr(v.sorti_le)}`,
  ];
  return morceaux.filter(Boolean).join(" · ");
}

// Ce qu'on sait du véhicule, hors contrôle SIV : [libellé, valeur].
export function identiteVehicule(v) {
  const lignes = [
    ["Modèle", v.modele ?? "—"], ["Client", v.client ?? "—"], ["Agence", v.agence ?? "—"],
    ["1re immatriculation", dateFr(v.date_premiere_immatriculation) ?? "—"],
  ];
  return v.sorti_le ? [...lignes, ["Sorti du parc le", dateFr(v.sorti_le)]] : lignes;
}
