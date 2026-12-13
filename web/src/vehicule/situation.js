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

export function descriptionVehicule(v) {
  const date = v.date_premiere_immatriculation?.split("-").reverse().join("/");
  const morceaux = [
    v.modele ?? "Modèle inconnu",
    date && `1re immatriculation ${date}`,
    v.client && `client ${v.client}`,
    v.sorti_le && `sorti du parc le ${v.sorti_le.split("-").reverse().join("/")}`,
  ];
  return morceaux.filter(Boolean).join(" · ");
}
