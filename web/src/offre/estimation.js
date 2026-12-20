// Estimation du prix mensuel du contrôle des cartes grises, selon la grille.
import { MINIMUM_MENSUEL, PALIERS, PARC_SUR_DEVIS } from "./grille.js";

export class NombreVehiculesInvalide extends Error {
  constructor(nombre) {
    super(`Nombre de véhicules invalide : ${nombre}. Il faut un entier à partir de 1.`);
    this.name = "NombreVehiculesInvalide";
  }
}

const auCentime = (montant) => Math.round(montant * 100) / 100;

export function estimerPrixMensuel(nombre) {
  if (!Number.isInteger(nombre) || nombre < 1) throw new NombreVehiculesInvalide(nombre);
  if (nombre >= PARC_SUR_DEVIS) return { surDevis: true };
  const { prix } = PALIERS.find((p) => nombre <= p.jusqua);
  const brut = auCentime(nombre * prix);
  const minimum = brut < MINIMUM_MENSUEL;
  return { surDevis: false, montant: minimum ? MINIMUM_MENSUEL : brut, prixUnitaire: prix, minimum };
}

// Ce qui est saisi dans le champ, traduit en état à afficher.
export function lireEstimation(texte) {
  if (texte.trim() === "") return { etat: "vide" };
  const nombre = Number(texte);
  try {
    const { surDevis, ...prix } = estimerPrixMensuel(nombre);
    return surDevis ? { etat: "devis", nombre } : { etat: "prix", nombre, ...prix };
  } catch (erreur) {
    if (erreur instanceof NombreVehiculesInvalide) return { etat: "invalide" };
    throw erreur;
  }
}
