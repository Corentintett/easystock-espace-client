import { expect, it } from "vitest";
import { COLONNES_CONTROLES } from "./colonnes.js";

it("décrit un contrôle en libellés lisibles", () => {
  const c = { controle_le: "2026-12-13T03:12:00+01:00", resultat: "vole", titulaire: null, vehicule: { plaque: "GA-123-AB", prochain_controle_le: null } };
  expect(COLONNES_CONTROLES.map((col) => col.valeur(c))).toEqual(["GA-123-AB", "13/12 3 h 12", "Véhicule volé", "", ""]);
});
