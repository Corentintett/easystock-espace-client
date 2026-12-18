// Règles d'affichage d'une préparation : calculs purs, sans appel à la base.
import { ORDRE_STATUTS, VUES_OBLIGATOIRES, statut } from "./libelles.js";

export function vuesManquantes(photos) {
  const prises = new Set(photos.map((p) => p.vue));
  return VUES_OBLIGATOIRES.filter((v) => !prises.has(v));
}

export function dernierePhotoParVue(photos) {
  const parVue = {};
  for (const p of photos) {
    if (!parVue[p.vue] || p.deposee_le > parVue[p.vue].deposee_le) parVue[p.vue] = p;
  }
  return parVue;
}

export function compterParStatut(preparations) {
  const compte = Object.fromEntries(ORDRE_STATUTS.map((s) => [s, 0]));
  for (const p of preparations) compte[p.statut] += 1;
  return compte;
}

export function etapesFrise(p) {
  const fin = ["faite", "non_realisee", "refusee", "annulee"].includes(p.statut) ? statut(p.statut).libelle : "Clôturée";
  return [
    { libelle: "Demandée", date: p.demandee_le },
    { libelle: "Planifiée pour le", date: p.planifiee_le, jourSeul: true },
    { libelle: "Commencée", date: p.commencee_le },
    { libelle: fin, date: p.cloturee_le },
  ].filter((e) => e.date);
}

export function peutAnnuler(preparation, role) {
  return preparation.statut === "demandee" && role !== "lecture";
}

// Heure à laquelle les photos montrent le véhicule : la clôture, sinon la dernière photo.
export function heureDuConstat(preparation, photos) {
  if (preparation.cloturee_le) return preparation.cloturee_le;
  const dates = photos.map((p) => p.deposee_le).sort();
  return dates.at(-1) ?? null;
}

// Photos dans l'ordre du tour du véhicule, puis l'emplacement ; à vue égale, par heure.
const RANG_VUE = [...VUES_OBLIGATOIRES, "emplacement"];
export function ordonnerPhotos(photos) {
  return photos.toSorted((a, b) => RANG_VUE.indexOf(a.vue) - RANG_VUE.indexOf(b.vue)
    || a.deposee_le.localeCompare(b.deposee_le));
}
