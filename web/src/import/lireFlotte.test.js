import { describe, expect, it } from "vitest";
import * as XLSX from "xlsx";
import { lignesDepuisTableau, lireClasseur, ColonnePlaqueAbsente } from "./lireFlotte.js";

describe("lireFlotte", () => {
  it("reconnaît les colonnes usuelles et normalise", () => {
    const { lignes, refusees } = lignesDepuisTableau([
      { Immatriculation: "ga123ab", "Modèle": "Clio", Client: "Transports Rivière", Agence: "Nord", "Date 1re immatriculation": "14/03/2023" },
      { Immatriculation: "1234 AB 75" },
    ]);
    expect(lignes).toEqual([{ plaque: "GA-123-AB", modele: "Clio", client: "Transports Rivière", agence: "Nord", date_premiere_immatriculation: "2023-03-14" }]);
    expect(refusees).toEqual([{ numero: 3, valeur: "1234 AB 75", raison: "plaque invalide" }]);
  });
  it("refuse les doublons", () => {
    const { refusees } = lignesDepuisTableau([{ Plaque: "GA-123-AB" }, { Plaque: "ga 123 ab" }]);
    expect(refusees[0].raison).toBe("en double");
  });
  it("exige une colonne de plaque", () => {
    expect(() => lignesDepuisTableau([{ Nom: "x" }])).toThrow(ColonnePlaqueAbsente);
  });
  it("lit un classeur Excel", () => {
    const livre = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(livre, XLSX.utils.json_to_sheet([{ Plaque: "HB-907-TR" }]), "Flotte");
    const octets = XLSX.write(livre, { type: "array", bookType: "xlsx" });
    expect(lireClasseur(octets).lignes[0].plaque).toBe("HB-907-TR");
  });
});
