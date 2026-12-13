import { describe, expect, it, vi } from "vitest";
import * as XLSX from "xlsx";
import { classeur, exporter } from "./export.js";

const colonnes = [{ titre: "Plaque", valeur: (l) => l.plaque }];

describe("export", () => {
  it("met une colonne par titre", () => {
    const feuille = classeur([{ plaque: "GA-123-AB" }], colonnes).Sheets.Export;
    expect(XLSX.utils.sheet_to_json(feuille)).toEqual([{ Plaque: "GA-123-AB" }]);
  });
  it("écrit le fichier sous le nom donné", () => {
    const ecrire = vi.fn();
    exporter([{ plaque: "X" }], colonnes, "controles.xlsx", ecrire);
    expect(ecrire.mock.calls[0][1]).toBe("controles.xlsx");
  });
  it("refuse un export vide", () => expect(() => exporter([], colonnes, "x", vi.fn())).toThrow(/vide/));
});
