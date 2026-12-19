// Jeu de données fictif de la démo (loueur, personnes et plaques inventés).
import { creerPreparationsDemo } from "./preparationsDemo.js";
import { actionsDemo } from "./actionsDemo.js";
import { creerDocumentsDemo } from "./documentsDemo.js";

const E = "espace-demo";
const espace = { id: E, nom: "Loueur Démo SAS", services: ["controle_siv", "preparation"] };
const nuit = (h, m) => `2026-12-13T0${h}:${m}:00+01:00`;

const MEMBRES = [
  ["m1", "Camille Martin", "admin", null, "demo"], ["m2", "Julien Roux", "gestionnaire", "Transports Rivière", "u2"],
  ["m3", "Sarah Benali", "gestionnaire", "Sud", "u3"], ["m4", "Direction financière", "lecture", null, "u4"],
  ["m5", "Thomas Petit", "gestionnaire", null, null],
].map(([id, nom, role, perimetre, user_id]) => ({
  id, nom, role, perimetre, user_id, espace_id: E, espace,
  email: `${nom.toLowerCase().replace(/ /g, ".").normalize("NFD").replace(/[̀-ͯ]/g, "")}@loueur-demo.fr`,
  derniere_visite: user_id ? "2026-12-13T08:30:00+01:00" : null,
}));

const VEHICULES = [
  ["v1", "GA-123-AB", "Peugeot 2008", "Transports Rivière", "Nord", "prete"],
  ["v2", "FX-482-KL", "Renault Clio V", "Transports Rivière", "Nord", "prete"],
  ["v3", "HB-907-TR", "Toyota Yaris", "Agence Sud", "Sud", "prete"],
  ["v4", "GD-310-PM", "Citroën C3", "Agence Sud", "Sud", "prete"],
  ["v5", "HK-055-ZD", "Dacia Sandero", "Transports Rivière", "Nord", "prete"],
  ["v6", "HF-230-LP", "Peugeot 208", "Agence Sud", "Sud", "manquante"],
  ["v7", "GQ-118-RS", "Renault Mégane", "Transports Rivière", "Nord", "illisible"],
  ["v8", "FZ-905-AA", "Kia Picanto", "Agence Sud", "Sud", "autre_vehicule"],
].map(([id, plaque, modele, client, agence, carte_grise_etat]) => ({
  id, plaque, modele, client, agence, carte_grise_etat, espace_id: E, sorti_le: null,
  prochain_controle_le: "2027-01-12", date_premiere_immatriculation: "2023-03-14",
  carte_grise_chemin: carte_grise_etat === "manquante" ? null : `${E}/${id}/cg.pdf`,
  carte_grise_note: carte_grise_etat === "illisible" ? "date I illisible" : null,
}));
const vehicule = (id) => VEHICULES.find((v) => v.id === id);
const membre = (id) => (id ? MEMBRES.find((m) => m.id === id) : null);

const ALERTES = [
  ["a1", "v1", "vole", "nouvelle", null, nuit(3, 12)], ["a2", "v2", "titulaire_change", "nouvelle", "m2", nuit(3, "08")],
  ["a3", "v3", "gage", "nouvelle", "m1", nuit(2, 57)], ["a4", "v4", "procedure_ve", "en_cours", "m1", "2026-12-12T03:00:00+01:00"],
  ["a5", "v5", "immobilisation", "attente_siv", "m2", "2026-12-10T03:00:00+01:00"],
].map(([id, vehicule_id, type, etape, responsable, ouverte_le]) => ({
  id, vehicule_id, type, etape, ouverte_le, levee_le: null, espace_id: E,
  vehicule: vehicule(vehicule_id), responsable: membre(responsable),
  notes: [{ id: `n${id}`, auteur: "Veille", texte: "Alerte ouverte par le passage de nuit.", cree_le: ouverte_le }],
}));

const CONTROLES = [
  ["c1", "v1", "vole", "Loueur Démo SAS", nuit(3, 12)], ["c2", "v2", "titulaire_change", "Particulier", nuit(3, "08")],
  ["c3", "v2", "en_regle", "Loueur Démo SAS", "2026-11-12T03:08:00+01:00"], ["c4", "v3", "gage", "Loueur Démo SAS", nuit(2, 57)],
  ["c5", "v6", "sans_reponse", null, nuit(2, 51)], ["c6", "v8", "en_regle", "Loueur Démo SAS", nuit(2, 44)],
].map(([id, vehicule_id, resultat, titulaire, controle_le]) => ({
  id, vehicule_id, resultat, titulaire, controle_le, espace_id: E,
  certificat_chemin: resultat === "sans_reponse" ? null : `${E}/${vehicule_id}/csa.pdf`, vehicule: vehicule(vehicule_id),
}));

const SYNTHESE = {
  vehicules: 12480, alertes_ouvertes: 23, nouvelles: 3, levees_mois: 11, delai_moyen_jours: 9,
  papiers: { prete: 12333, manquante: 92, illisible: 41, autre_vehicule: 14 }, dernier_passage: nuit(3, 42),
  nuit: { en_regle: 2117, vole: 1, titulaire_change: 1, gage: 1, sans_reponse: 15 },
  controles_30_jours: 12402, prochains_7_jours: 14900, demandes_en_attente: 3,
};

export const JEU_DEMO = { tables: { membres: MEMBRES, vehicules: VEHICULES, alertes: ALERTES, controles: CONTROLES }, rpc: { espace_synthese: SYNTHESE, flotte_importer: { ajoutes: 312, mis_a_jour: 12168, sortis: 87, refuses: 4 } } };

// Un jeu neuf à chaque ouverture : les actions de la démo le modifient en mémoire.
export function creerJeuDemo(maintenant = new Date()) {
  const copie = Object.fromEntries(Object.entries(JEU_DEMO.tables).map(([nom, lignes]) => [nom, lignes.map((l) => ({ ...l }))]));
  const tables = { ...copie, ...creerPreparationsDemo(maintenant), documents: creerDocumentsDemo(maintenant) };
  return { tables, rpc: { ...JEU_DEMO.rpc, ...actionsDemo(tables) } };
}
