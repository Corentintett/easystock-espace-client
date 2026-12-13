import { describe, expect, it } from "vitest";
import { fauxSupabase } from "../test/fauxSupabase.js";
import { lireMesEspaces, lireSynthese, lireAlertes, lireControles, lireVehicule, lireEquipe, lirePapiersACorriger, lienFichier } from "./lecture.api.js";
import { ErreurDonnees } from "./verifier.js";

describe("lecture.api", () => {
  it("lit mes espaces par mon identifiant", async () => {
    const sb = fauxSupabase({ tables: { membres: [{ id: "m1", role: "admin" }] } });
    expect(await lireMesEspaces(sb, "u1")).toEqual([{ id: "m1", role: "admin" }]);
    expect(sb.appels[0].chaine.appels).toContainEqual(["eq", "user_id", "u1"]);
  });
  it("lit la synthèse par la fonction de la base", async () => {
    const sb = fauxSupabase({ rpc: { espace_synthese: { vehicules: 3 } } });
    expect(await lireSynthese(sb, "e1")).toEqual({ vehicules: 3 });
    expect(sb.appels[0].args).toEqual({ p_espace: "e1" });
  });
  it("pagine et filtre les contrôles", async () => {
    const sb = fauxSupabase({ tables: { controles: [{ id: "c1" }] } });
    const page = await lireControles(sb, "e1", { plaque: "ga-12", resultat: "vole", page: 2 });
    expect(page).toEqual({ lignes: [{ id: "c1" }], total: 1 });
    const appels = sb.appels[0].chaine.appels;
    expect(appels).toContainEqual(["range", 100, 149]);
    expect(appels).toContainEqual(["ilike", "vehicule.plaque", "%GA-12%"]);
    expect(appels).toContainEqual(["eq", "resultat", "vole"]);
  });
  it("lit un véhicule avec ses contrôles et ses alertes", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1" }], controles: [{ id: "c1" }], alertes: [] } });
    expect(await lireVehicule(sb, "v1")).toEqual({ vehicule: { id: "v1" }, controles: [{ id: "c1" }], alertes: [] });
  });
  it("lit les alertes, l'équipe et les papiers à corriger", async () => {
    const sb = fauxSupabase({ tables: { alertes: [{ id: "a" }], membres: [{ id: "m" }], vehicules: [{ id: "v" }] } });
    expect(await lireAlertes(sb, "e1")).toHaveLength(1);
    expect(await lireEquipe(sb, "e1")).toHaveLength(1);
    expect(await lirePapiersACorriger(sb, "e1")).toHaveLength(1);
  });
  it("donne un lien signé pour un fichier, ou rien sans chemin", async () => {
    const sb = fauxSupabase();
    expect(await lienFichier(sb, "certificats", "e/v/c.pdf")).toBe("https://signe/e/v/c.pdf");
    expect(await lienFichier(sb, "certificats", null)).toBeNull();
  });
  it("fait remonter une erreur de la base", async () => {
    const sb = fauxSupabase({ erreurs: { alertes: { message: "panne" } } });
    await expect(lireAlertes(sb, "e1")).rejects.toThrow(ErreurDonnees);
  });
});

describe("lireAVenir et lireVehicules", () => {
  it("trie les véhicules par prochain contrôle et pagine", async () => {
    const { lireAVenir } = await import("./lecture.api.js");
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v" }] } });
    expect(await lireAVenir(sb, "e1", 1)).toEqual({ lignes: [{ id: "v" }], total: 1 });
    expect(sb.appels[0].chaine.appels).toContainEqual(["range", 50, 99]);
  });
  it("cherche les véhicules par plaque", async () => {
    const { lireVehicules } = await import("./lecture.api.js");
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v" }] } });
    await lireVehicules(sb, "e1", { plaque: " hb-9" });
    expect(sb.appels[0].chaine.appels).toContainEqual(["ilike", "plaque", "%HB-9%"]);
  });
});

describe("lireVehiculesParPlaques", () => {
  it("cherche les plaques données, ou rien sans plaque", async () => {
    const { lireVehiculesParPlaques } = await import("./lecture.api.js");
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v", plaque: "GA-123-AB" }] } });
    expect(await lireVehiculesParPlaques(sb, "e1", ["GA-123-AB"])).toHaveLength(1);
    expect(sb.appels[0].chaine.appels).toContainEqual(["in", "plaque", ["GA-123-AB"]]);
    expect(await lireVehiculesParPlaques(sb, "e1", [])).toEqual([]);
  });
});
