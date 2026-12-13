// Dossiers d'alertes : colonnes par étape et bilan par type.
import { etape, resultat, ORDRE_ETAPES, TYPES_ALERTE } from "../commun/libelles.js";
import { dateCourte, ilYa } from "../commun/formats.js";

const JOUR = 86400000;
const duree = (a) => Math.round((new Date(a.levee_le) - new Date(a.ouverte_le)) / JOUR);
const debutDuMois = (maintenant) => new Date(maintenant.getFullYear(), maintenant.getMonth(), 1);
const leveeCeMois = (a, maintenant) => a.levee_le && new Date(a.levee_le) >= debutDuMois(maintenant);

export function colonnesParEtape(alertes, maintenant = new Date()) {
  return ORDRE_ETAPES.map((code) => ({
    etape: code,
    libelle: etape(code).libelle,
    alertes: alertes.filter((a) => a.etape === code && (code !== "levee" || leveeCeMois(a, maintenant))),
  }));
}

export function bilanParType(alertes, maintenant = new Date()) {
  return TYPES_ALERTE.map((type) => {
    const duType = alertes.filter((a) => a.type === type);
    const levees = duType.filter((a) => a.levee_le);
    const moyenne = levees.length ? Math.round(levees.reduce((t, a) => t + duree(a), 0) / levees.length) : null;
    return {
      type, libelle: resultat(type).libelle, conseil: resultat(type).conseil,
      ouverts: duType.filter((a) => a.etape !== "levee").length,
      leveesMois: duType.filter((a) => leveeCeMois(a, maintenant)).length,
      delaiMoyen: moyenne === null ? "—" : `${moyenne} j`,
    };
  });
}

export function detailCarte(alerte, maintenant = new Date()) {
  if (alerte.levee_le) return `levée le ${dateCourte(alerte.levee_le)} · ${duree(alerte)} j`;
  return `${ilYa(alerte.ouverte_le, maintenant)} · ${alerte.responsable?.nom ?? "à assigner"}`;
}
