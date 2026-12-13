// Chiffres de l'accueil, à partir de la synthèse calculée par la base.
import { milliers } from "../commun/formats.js";
import { papier, TYPES_ALERTE, ORDRE_ETAPES } from "../commun/libelles.js";

const A_REPRENDRE = ["manquante", "illisible", "autre_vehicule"];

const somme = (objet, cles) => cles.reduce((total, cle) => total + (objet?.[cle] ?? 0), 0);

export function cartesSynthese(s) {
  return [
    { titre: "Véhicules surveillés", valeur: milliers(s.vehicules), detail: "contrôlés tous les 30 jours" },
    { titre: "Alertes ouvertes", valeur: milliers(s.alertes_ouvertes), detail: `dont ${s.nouvelles} nouvelles` },
    { titre: "Papiers à reprendre", valeur: milliers(somme(s.papiers, A_REPRENDRE)), detail: "scans manquants ou illisibles" },
    { titre: "Levées ce mois-ci", valeur: milliers(s.levees_mois),
      detail: s.delai_moyen_jours == null ? "aucune levée récente" : `délai moyen : ${s.delai_moyen_jours} jours` },
  ];
}

export function papiersAVerifier(s) {
  return A_REPRENDRE.map((code) => ({ libelle: papier(code).libelle, nombre: milliers(s.papiers?.[code] ?? 0) }));
}

export function prochainsControles(s) {
  return [
    { libelle: "Les 7 prochains jours", nombre: milliers(s.prochains_7_jours ?? 0) },
    { libelle: "Contrôles demandés en urgence", nombre: milliers(s.demandes_en_attente ?? 0) },
  ];
}

export function titreDuJour(nouvelles) {
  if (!nouvelles) return "Rien de neuf à traiter";
  return `${nouvelles} alerte${nouvelles > 1 ? "s" : ""} à traiter`;
}

export function alertesPrioritaires(alertes, membreId = null) {
  return alertes
    .filter((a) => a.etape !== "levee")
    .filter((a) => !membreId || a.responsable?.id === membreId)
    .toSorted((a, b) => ORDRE_ETAPES.indexOf(a.etape) - ORDRE_ETAPES.indexOf(b.etape)
      || TYPES_ALERTE.indexOf(a.type) - TYPES_ALERTE.indexOf(b.type));
}
