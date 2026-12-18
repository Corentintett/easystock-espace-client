import { describe, expect, it } from "vitest";
import { statut, typePreparation, vue, motifAbsence, ORDRE_STATUTS, TYPES, VUES_OBLIGATOIRES, MOTIFS } from "./libelles.js";
import { CodeInconnu } from "../commun/libelles.js";

describe("libellés des préparations", () => {
  it("traduit statut, type, vue et motif", () => {
    expect(statut("non_realisee")).toMatchObject({ libelle: "Non réalisée", ton: "saumon" });
    expect(typePreparation("accueil_remise")).toBe("Accueil / remise du véhicule");
    expect(vue("interieur_arriere")).toBe("Intérieur arrière");
    expect(motifAbsence("cle_indisponible")).toBe("Clé indisponible");
  });
  it("liste les 7 vues obligatoires, sans l'emplacement", () => {
    expect(VUES_OBLIGATOIRES).toHaveLength(7);
    expect(VUES_OBLIGATOIRES).not.toContain("emplacement");
  });
  it("ordonne les statuts et les choix", () => {
    expect(ORDRE_STATUTS[0]).toBe("demandee");
    expect(TYPES).toEqual(["preparation_complete", "accueil_remise"]);
    expect(MOTIFS).toEqual(["vehicule_absent", "cle_indisponible"]);
  });
  it("refuse un code inconnu", () => {
    expect(() => statut("perdue")).toThrow(CodeInconnu);
    expect(() => vue("toit")).toThrow(CodeInconnu);
  });
});
