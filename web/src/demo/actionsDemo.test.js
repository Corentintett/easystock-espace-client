import { describe, expect, it } from "vitest";
import { actionsDemo } from "./actionsDemo.js";

const tables = () => ({
  vehicules: [{ id: "v1", espace_id: "e1", plaque: "GA-123-AB", modele: "Clio" }], espaces: [{ id: "e1", nom: "Loueur Démo" }],
  preparations: [], preparation_photos: [], factures: [], facture_preparations: [], documents: [],
});
const maintenant = () => "2026-12-18T10:00:00.000Z";

describe("actionsDemo", () => {
  it("rejoue une demande jusqu'à la préparation faite", () => {
    const t = tables();
    const a = actionsDemo(t, maintenant);
    const id = a.preparation_demander({ p_vehicule: "v1", p_type: "preparation_complete", p_souhaitee_le: "2026-12-19", p_lieu: "Flins", p_commentaire: "" });
    a.preparation_planifier({ p_preparation: id, p_le: "2026-12-19" });
    a.preparation_commencer({ p_preparation: id });
    a.preparation_photo_ajouter({ p_preparation: id, p_vue: "avant", p_chemin: "e1/v1/preparations/x/avant.jpg", p_prise_le: null });
    a.preparation_terminer({ p_preparation: id });
    expect(t.preparations[0]).toMatchObject({ plaque: "GA-123-AB", statut: "faite", planifiee_le: "2026-12-19", operateur: "Corentin", cloturee_le: maintenant() });
    expect(t.preparation_photos[0]).toMatchObject({ preparation_id: id, vue: "avant", deposee_le: maintenant() });
  });
  it("note le motif d'un refus ou d'une absence", () => {
    const t = tables();
    t.preparations.push({ id: "p1", statut: "planifiee" }, { id: "p2", statut: "planifiee" });
    const a = actionsDemo(t, maintenant);
    a.preparation_refuser({ p_preparation: "p1", p_motif: "Hors créneau" });
    a.preparation_constater_absence({ p_preparation: "p2", p_motif: "cle_indisponible", p_note: "" });
    expect(t.preparations[0]).toMatchObject({ statut: "refusee", motif: "Hors créneau" });
    expect(t.preparations[1]).toMatchObject({ statut: "non_realisee", motif_non_realisation: "cle_indisponible", motif: null });
  });
  it("dépose une facture liée, puis la marque payée", () => {
    const t = tables();
    t.preparations.push({ id: "p1", statut: "faite", factures: [] });
    const a = actionsDemo(t, maintenant);
    const id = a.facture_deposer({ p_espace: "e1", p_numero: "F-1", p_emise_le: "2026-12-18", p_montant_ht: 100, p_montant_ttc: 120, p_chemin: "e1/factures/f.pdf", p_preparations: ["p1"] });
    a.facture_poser_lien({ p_facture: id, p_lien: "https://buy.stripe.com/test_1" });
    expect(t.factures[0].lien_paiement).toBe("https://buy.stripe.com/test_1");
    a.facture_marquer_payee({ p_facture: id, p_payee_le: "2026-12-18" });
    expect(t.factures[0]).toMatchObject({ numero: "F-1", statut: "payee", preparations: [{ preparation_id: "p1" }] });
    expect(t.preparations[0].factures).toEqual([{ facture_id: id }]);
    expect(t.facture_preparations[0].facture.numero).toBe("F-1");
  });
  it("dépose un document dans l'espace d'un client", () => {
    const t = tables();
    const id = actionsDemo(t, maintenant).document_deposer({ p_espace: "e1", p_type: "contrat", p_titre: " Contrat signé ",
      p_date: "2026-12-18", p_chemin: "e1/documents/c.pdf" });
    expect(t.documents[0]).toMatchObject({ id, type: "contrat", titre: "Contrat signé", deposee_le: maintenant(),
      deposee_par: "Corentin", espace: { nom: "Loueur Démo" } });
  });
});
