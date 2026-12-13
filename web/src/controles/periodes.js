// Périodes de filtre et chiffres de la page Contrôles.
import { dateCourte, milliers } from "../commun/formats.js";

const HEURES = { nuit: 12, "7j": 24 * 7, "30j": 24 * 30, tout: null };

export function depuisPeriode(periode, maintenant = new Date()) {
  if (!(periode in HEURES)) throw new Error(`Période inconnue : ${periode}`);
  if (HEURES[periode] === null) return null;
  return new Date(maintenant.getTime() - HEURES[periode] * 3600000).toISOString();
}

export function libelleProchain(date, maintenant = new Date()) {
  if (!date) return "à planifier";
  const demain = new Date(maintenant.getTime() + 86400000).toISOString().slice(0, 10);
  return date === demain ? "demain" : dateCourte(`${date}T12:00:00Z`);
}

export function statsControles(s) {
  const nuit = s.nuit ?? {};
  const total = Object.values(nuit).reduce((a, b) => a + b, 0);
  const alertes = total - (nuit.en_regle ?? 0) - (nuit.sans_reponse ?? 0);
  const part = s.vehicules ? `${Math.floor((100 * s.controles_30_jours) / s.vehicules)} % du parc contrôlé` : "aucun véhicule suivi";
  return [
    { titre: "Dernière nuit", valeur: `${milliers(total)} vérifiées`,
      detail: `${milliers(nuit.en_regle ?? 0)} en règle · ${alertes} alertes · ${nuit.sans_reponse ?? 0} sans réponse` },
    { titre: "30 derniers jours", valeur: `${milliers(s.controles_30_jours)} / ${milliers(s.vehicules)}`, detail: part },
  ];
}
