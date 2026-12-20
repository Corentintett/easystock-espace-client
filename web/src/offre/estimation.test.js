import { describe, expect, it } from "vitest";
import { estimerPrixMensuel, lireEstimation, NombreVehiculesInvalide } from "./estimation.js";

describe("estimerPrixMensuel", () => {
  it("applique le prix du palier à tout le parc", () => {
    expect(estimerPrixMensuel(100)).toEqual({ surDevis: false, montant: 200, prixUnitaire: 2, minimum: false });
    expect(estimerPrixMensuel(101)).toEqual({ surDevis: false, montant: 151.5, prixUnitaire: 1.5, minimum: false });
    expect(estimerPrixMensuel(2000)).toEqual({ surDevis: false, montant: 2000, prixUnitaire: 1, minimum: false });
  });
  it("relève au minimum mensuel un petit parc", () => {
    expect(estimerPrixMensuel(1)).toEqual({ surDevis: false, montant: 49, prixUnitaire: 2, minimum: true });
    expect(estimerPrixMensuel(25).montant).toBe(50);
  });
  it("passe sur devis au-delà de 2 000 véhicules", () => {
    expect(estimerPrixMensuel(2001)).toEqual({ surDevis: true });
  });
  it("refuse un nombre qui n'est pas un entier positif", () => {
    for (const n of [0, -3, 2.5, Number.NaN]) expect(() => estimerPrixMensuel(n)).toThrow(NombreVehiculesInvalide);
  });
});

describe("lireEstimation", () => {
  it("ne dit rien tant que le champ est vide", () => expect(lireEstimation("  ")).toEqual({ etat: "vide" }));
  it("estime ce qui est saisi", () => {
    expect(lireEstimation("300")).toEqual({ etat: "prix", nombre: 300, montant: 450, prixUnitaire: 1.5, minimum: false });
    expect(lireEstimation("5000")).toEqual({ etat: "devis", nombre: 5000 });
  });
  it("signale une saisie invalide", () => expect(lireEstimation("douze")).toEqual({ etat: "invalide" }));
});
