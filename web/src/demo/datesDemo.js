// Dates de la démo, relatives au jour où on la lance : une demande reste à venir.
const JOUR = 86400000;

export function jourDecale(maintenant, jours) {
  return new Date(maintenant.getTime() + jours * JOUR).toISOString().slice(0, 10);
}

export function instantDecale(maintenant, jours, heures = 0) {
  return new Date(maintenant.getTime() + jours * JOUR + heures * 3600000).toISOString();
}
