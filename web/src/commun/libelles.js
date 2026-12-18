// Codes de la base → libellés affichés. Un code inconnu est une erreur :
// la base a changé sans que le site suive.
export class CodeInconnu extends Error {
  constructor(famille, code) {
    super(`Code ${famille} inconnu : « ${code} ». Mettre à jour commun/libelles.js.`);
    this.name = "CodeInconnu";
  }
}

const RESULTATS = {
  en_regle: { libelle: "En règle", ton: "vert" },
  vole: { libelle: "Véhicule volé", ton: "rouge", conseil: "Prévenir l'assureur et les forces de l'ordre" },
  titulaire_change: { libelle: "Titulaire changé", ton: "saumon", conseil: "Vérifier la vente ou la restitution" },
  gage: { libelle: "Gage ou opposition", ton: "saumon", conseil: "Demander la mainlevée au créancier" },
  procedure_ve: { libelle: "Procédure VE", ton: "violet", conseil: "Suivre l'expertise et les réparations" },
  immobilisation: { libelle: "Immobilisation", ton: "gris", conseil: "Localiser le véhicule, régler la fourrière" },
  sans_reponse: { libelle: "Sans réponse", ton: "gris" },
};
const ETAPES = {
  nouvelle: { libelle: "Nouvelles", singulier: "Nouvelle" }, en_cours: { libelle: "En cours", singulier: "En cours" },
  attente_siv: { libelle: "Attente du SIV", singulier: "Attente du SIV" }, levee: { libelle: "Levées", singulier: "Levée" },
};
const ROLES = {
  admin: { libelle: "Admin", ton: "orange", detail: "Tout voir, tout traiter, inviter l'équipe, importer la flotte." },
  gestionnaire: { libelle: "Gestionnaire", ton: "gris", detail: "Traiter les alertes de son périmètre, déposer des cartes grises." },
  lecture: { libelle: "Lecture seule", ton: "violet", detail: "Consulter et exporter, sans rien modifier." },
};
const PAPIERS = {
  manquante: { libelle: "Carte grise absente", action: "Déposer" },
  a_lire: { libelle: "En cours de lecture", action: "Remplacer" },
  illisible: { libelle: "Scan illisible", action: "Remplacer" },
  autre_vehicule: { libelle: "Carte grise d'un autre véhicule", action: "Corriger" },
  prete: { libelle: "Prête", action: null },
};

export function chercher(table, famille) {
  return (code) => {
    if (!(code in table)) throw new CodeInconnu(famille, code);
    return table[code];
  };
}

export const resultat = chercher(RESULTATS, "résultat");
export const etape = chercher(ETAPES, "étape");
export const role = chercher(ROLES, "rôle");
export const papier = chercher(PAPIERS, "papier");
export const TYPES_ALERTE = ["vole", "titulaire_change", "gage", "procedure_ve", "immobilisation"];
export const ORDRE_ETAPES = Object.keys(ETAPES);
export const ORDRE_ROLES = ["gestionnaire", "lecture", "admin"];
