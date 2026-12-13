// Fichier de flotte (Excel ou CSV) → lignes prêtes pour l'import.
import * as XLSX from "xlsx";
import { normaliserPlaque } from "./plaque.js";

export class ColonnePlaqueAbsente extends Error {
  constructor() {
    super("Aucune colonne « Plaque » ou « Immatriculation » trouvée : ajoutez-la en première ligne du fichier.");
    this.name = "ColonnePlaqueAbsente";
  }
}

const COLONNES = {
  plaque: /^(plaque|immat|immatriculation)$/, modele: /^mod[eè]le$/, client: /^client$/,
  agence: /^agence$/, date_premiere_immatriculation: /(1re|premi[eè]re).*immat|^date d.?immat/,
};

const simplifier = (titre) => titre.trim().toLowerCase().replace(/\s+/g, " ");
const champ = (titre) => Object.keys(COLONNES).find((c) => COLONNES[c].test(simplifier(titre)));

function dateIso(valeur) {
  const jma = String(valeur ?? "").trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (jma) return `${jma[3]}-${jma[2]}-${jma[1]}`;
  return /^\d{4}-\d{2}-\d{2}$/.test(String(valeur ?? "")) ? valeur : null;
}

function versLigne(brute) {
  const ligne = {};
  for (const [titre, valeur] of Object.entries(brute)) {
    const nom = champ(titre);
    if (nom) ligne[nom] = String(valeur).trim();
  }
  return { ...ligne, plaque: normaliserPlaque(ligne.plaque), brute: ligne.plaque, date_premiere_immatriculation: dateIso(ligne.date_premiere_immatriculation) };
}

export function lignesDepuisTableau(tableau) {
  if (tableau.length && !Object.keys(tableau[0]).some((t) => champ(t) === "plaque")) throw new ColonnePlaqueAbsente();
  const vues = new Set();
  const lignes = [];
  const refusees = [];
  tableau.map(versLigne).forEach(({ brute, ...ligne }, index) => {
    const raison = !ligne.plaque ? "plaque invalide" : vues.has(ligne.plaque) ? "en double" : null;
    if (raison) return refusees.push({ numero: index + 2, valeur: brute ?? "", raison });
    vues.add(ligne.plaque);
    lignes.push(Object.fromEntries(Object.entries(ligne).filter(([, v]) => v)));
  });
  return { lignes, refusees };
}

export function lireClasseur(octets) {
  const livre = XLSX.read(octets, { type: "array", raw: false });
  const feuille = livre.Sheets[livre.SheetNames[0]];
  return lignesDepuisTableau(XLSX.utils.sheet_to_json(feuille, { defval: "", raw: false }));
}
