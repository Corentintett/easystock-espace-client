// Ordre de la liste de l'atelier : ce qui est en cours, puis ce qui est planifié
// (le plus tôt d'abord), puis les demandes à planifier ; les closes à part.
const RANG = { en_cours: 0, planifiee: 1, demandee: 2 };

const dateDePassage = (p) => p.planifiee_le ?? p.souhaitee_le ?? "";

function comparerAFaire(a, b) {
  return RANG[a.statut] - RANG[b.statut] || dateDePassage(a).localeCompare(dateDePassage(b));
}

export function trierAtelier(preparations) {
  const aFaire = preparations.filter((p) => p.statut in RANG).toSorted(comparerAFaire);
  const closes = preparations.filter((p) => !(p.statut in RANG))
    .toSorted((a, b) => (b.cloturee_le ?? "").localeCompare(a.cloturee_le ?? ""));
  return { aFaire, closes };
}
