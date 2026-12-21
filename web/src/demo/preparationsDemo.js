// Préparations, photos et factures fictives de la démo (loueurs et plaques inventés).
import { instantDecale, jourDecale } from "./datesDemo.js";

const E = "espace-demo";
const ESPACES = [{ id: E, nom: "Loueur Démo SAS" }, { id: "espace-demo-2", nom: "Autre Loueur Démo" }];
const TOUR = ["avant", "arriere", "gauche", "droite", "interieur_avant", "interieur_arriere", "compteur"];
const nomEspace = (id) => ({ nom: ESPACES.find((e) => e.id === id).nom });

const DEMANDES = [
  ["d1", "v1", "GA-123-AB", "preparation_complete", "demandee", 1, "Flins, allée B, place 12", "Clé dans la boîte à clés n° 4"],
  ["d2", "v2", "FX-482-KL", "accueil_remise", "planifiee", 1, "Flins, accueil", "Remise au convoyeur à 14 h"],
  ["d3", "v3", "HB-907-TR", "preparation_complete", "en_cours", 0, "Flins, allée C", null],
  ["d4", "v4", "GD-310-PM", "preparation_complete", "faite", -2, "Flins, allée A", null],
  ["d5", "v5", "HK-055-ZD", "preparation_complete", "non_realisee", -1, "Flins, allée B, place 12", null],
  ["d6", "x1", "HD-512-QA", "preparation_complete", "demandee", 2, "Flins, allée D", null, "espace-demo-2"],
];
const passe = (statut, ...statuts) => statuts.includes(statut);

const preparation = (m) => ([id, vehicule_id, plaque, type, statut, decalage, lieu, commentaire, espace_id = E]) => ({
  id, espace_id, vehicule_id, plaque, modele: null, type, statut, lieu, commentaire, espace: nomEspace(espace_id),
  souhaitee_le: jourDecale(m, decalage), demandee_le: instantDecale(m, decalage - 3),
  planifiee_le: statut === "demandee" ? null : jourDecale(m, decalage),
  commencee_le: passe(statut, "en_cours", "faite") ? instantDecale(m, decalage, -1) : null,
  cloturee_le: passe(statut, "faite", "non_realisee") ? instantDecale(m, decalage) : null,
  operateur: passe(statut, "demandee", "planifiee") ? null : "Corentin",
  motif: statut === "non_realisee" ? "Place B12 vide au passage" : null,
  motif_non_realisation: statut === "non_realisee" ? "vehicule_absent" : null,
  factures: id === "d4" ? [{ facture_id: "f2" }] : [],
});

function photos(m) {
  const photo = (preparation, vue, jours, minutes) => ({
    id: `${preparation}-${vue}`, preparation_id: preparation, vue, chemin: `${E}/${preparation}/preparations/${vue}.jpg`,
    deposee_le: instantDecale(m, jours, minutes / 60), prise_le: instantDecale(m, jours, (minutes - 1) / 60), deposee_par: "Corentin",
  });
  return [...TOUR.map((v, i) => photo("d4", v, -2, i - 10)), ...TOUR.slice(0, 3).map((v, i) => photo("d3", v, 0, i - 20)),
    photo("d5", "emplacement", -1, -2)];
}

function factures(m) {
  const facture = (id, numero, jours, ht, statut, preparations) => ({
    id, espace_id: E, numero, emise_le: jourDecale(m, jours), montant_ht: ht, montant_ttc: Math.round(ht * 120) / 100,
    statut, payee_le: statut === "payee" ? jourDecale(m, jours + 3) : null, chemin: `${E}/factures/${numero}.pdf`,
    espace: nomEspace(E), preparations: preparations.map((preparation_id) => ({ preparation_id })),
    lien_paiement: statut === "a_payer" ? "https://buy.stripe.com/test_demo" : null,
  });
  return [facture("f1", "F-DEMO-001", -17, 1000, "payee", []), facture("f2", "F-DEMO-002", -1, 90, "a_payer", ["d4"])];
}

export function creerPreparationsDemo(maintenant) {
  const lesFactures = factures(maintenant);
  const lien = { preparation_id: "d4", facture_id: "f2", facture: lesFactures[1] };
  return {
    preparations: DEMANDES.map(preparation(maintenant)), preparation_photos: photos(maintenant), factures: lesFactures,
    facture_preparations: [lien], operateurs: [{ user_id: "atelier", nom: "Corentin" }], espaces: ESPACES,
  };
}
