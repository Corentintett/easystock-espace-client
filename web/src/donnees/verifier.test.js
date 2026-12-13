import { describe, expect, it } from "vitest";
import { verifier, ErreurDonnees, AccesRefuse } from "./verifier.js";

describe("verifier", () => {
  it("rend les données quand tout va bien", () => {
    expect(verifier({ data: [1, 2], error: null })).toEqual([1, 2]);
  });
  it("traduit un refus d'accès en AccesRefuse", () => {
    const appel = () => verifier({ data: null, error: { code: "42501", message: "Accès refusé : action réservée à admin" } });
    expect(appel).toThrow(AccesRefuse);
    expect(appel).toThrow(/réservée à admin/);
  });
  it("remonte toute autre erreur en ErreurDonnees", () => {
    expect(() => verifier({ data: null, error: { message: "timeout" } })).toThrow(ErreurDonnees);
  });
});
