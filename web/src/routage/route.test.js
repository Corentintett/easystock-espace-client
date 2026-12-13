import { describe, expect, it } from "vitest";
import { lireRoute, lien } from "./route.js";

describe("route", () => {
  it("lit la page et l'identifiant dans l'ancre", () => {
    expect(lireRoute("#/vehicule/v1")).toEqual({ page: "vehicule", id: "v1" });
    expect(lireRoute("#/controles")).toEqual({ page: "controles", id: null });
  });
  it("ouvre l'accueil par défaut ou sur une page inconnue", () => {
    expect(lireRoute("")).toEqual({ page: "accueil", id: null });
    expect(lireRoute("#/nimporte")).toEqual({ page: "accueil", id: null });
  });
  it("fabrique les liens", () => {
    expect(lien("vehicule", "v1")).toBe("#/vehicule/v1");
    expect(lien("accueil")).toBe("#/");
  });
});
