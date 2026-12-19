import { describe, expect, it } from "vitest";
import { lireRoute, lien } from "./route.js";

describe("route", () => {
  it("lit la page et l'identifiant dans l'ancre", () => {
    expect(lireRoute("#/vehicule/v1")).toEqual({ page: "vehicule", id: "v1" });
    expect(lireRoute("#/controles")).toEqual({ page: "controles", id: null });
    expect(lireRoute("#/documents")).toEqual({ page: "documents", id: null });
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

describe("route de l'atelier", () => {
  it("lit les pages de l'atelier et retombe sur sa liste", async () => {
    const { PAGES_ATELIER } = await import("./route.js");
    expect(lireRoute("#/atelier-preparation/p1", PAGES_ATELIER)).toEqual({ page: "atelier-preparation", id: "p1" });
    expect(lireRoute("#/controles", PAGES_ATELIER)).toEqual({ page: "atelier", id: null });
    expect(lireRoute("#/atelier-documents", PAGES_ATELIER)).toEqual({ page: "atelier-documents", id: null });
  });
});
