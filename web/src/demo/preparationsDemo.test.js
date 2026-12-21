import { describe, expect, it } from "vitest";
import { creerPreparationsDemo } from "./preparationsDemo.js";
import { compterParStatut, vuesManquantes } from "../preparations/preparation.js";

const jeu = creerPreparationsDemo(new Date("2026-12-18T10:00:00Z"));

describe("préparations de la démo", () => {
  it("couvre chaque étape du parcours", () => {
    expect(compterParStatut(jeu.preparations)).toMatchObject({ demandee: 2, planifiee: 1, en_cours: 1, faite: 1, non_realisee: 1 });
  });
  it("prouve la préparation faite par ses 7 vues, et l'absence par l'emplacement", () => {
    expect(vuesManquantes(jeu.preparation_photos.filter((p) => p.preparation_id === "d4"))).toEqual([]);
    expect(jeu.preparation_photos.find((p) => p.preparation_id === "d5").vue).toBe("emplacement");
  });
  it("relie la facture à payer à la préparation faite", () => {
    expect(jeu.factures.find((f) => f.statut === "a_payer").preparations).toEqual([{ preparation_id: "d4" }]);
    expect(jeu.facture_preparations[0].facture.numero).toBe("F-DEMO-002");
    expect(jeu.factures.map((f) => f.lien_paiement)).toEqual([null, "https://buy.stripe.com/test_demo"]);
  });
  it("garde une demande à venir", () => expect(jeu.preparations[0].souhaitee_le).toBe("2026-12-19"));
});
