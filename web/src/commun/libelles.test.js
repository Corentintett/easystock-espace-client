import { describe, expect, it } from "vitest";
import { resultat, etape, role, papier, CodeInconnu } from "./libelles.js";

describe("libellés", () => {
  it("traduit un résultat du SIV avec son ton et son conseil", () => {
    expect(resultat("vole")).toMatchObject({ libelle: "Véhicule volé", ton: "rouge" });
    expect(resultat("gage").conseil).toMatch(/mainlevée/);
  });
  it("traduit une étape, un rôle, un état de papier", () => {
    expect(etape("attente_siv").libelle).toBe("Attente du SIV");
    expect(etape("levee").singulier).toBe("Levée");
    expect(role("lecture").libelle).toBe("Lecture seule");
    expect(papier("autre_vehicule").libelle).toBe("Carte grise d'un autre véhicule");
  });
  it("refuse un code inconnu plutôt que d'afficher du vide", () => {
    expect(() => resultat("mystere")).toThrow(CodeInconnu);
  });
});
