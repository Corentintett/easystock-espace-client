import { describe, expect, it } from "vitest";
import { fauxSupabase } from "../test/fauxSupabase.js";
import { lirePreparations, lirePreparation, demanderPreparation, annulerPreparation, trouverVehicule, VehiculeIntrouvable, PlaqueInvalide } from "./preparations.api.js";
import { ErreurDonnees } from "./verifier.js";

describe("preparations.api — lectures", () => {
  it("lit les préparations de l'espace, les plus récentes d'abord", async () => {
    const sb = fauxSupabase({ tables: { preparations: [{ id: "p1" }] } });
    expect(await lirePreparations(sb, "e1")).toEqual([{ id: "p1" }]);
    expect(sb.appels[0].chaine.appels).toContainEqual(["eq", "espace_id", "e1"]);
    expect(sb.appels[0].chaine.appels).toContainEqual(["order", "demandee_le", { ascending: false }]);
  });
  it("lit une préparation avec ses photos et ses factures", async () => {
    const sb = fauxSupabase({ tables: {
      preparations: [{ id: "p1" }], preparation_photos: [{ id: "ph" }],
      facture_preparations: [{ facture: { id: "f1", numero: "F-1" } }],
    } });
    expect(await lirePreparation(sb, "p1")).toEqual({ preparation: { id: "p1" }, photos: [{ id: "ph" }], factures: [{ id: "f1", numero: "F-1" }] });
  });
  it("fait remonter une erreur de lecture", async () => {
    const sb = fauxSupabase({ erreurs: { preparation_photos: { message: "panne" } } });
    await expect(lirePreparation(sb, "p1")).rejects.toThrow(ErreurDonnees);
  });
});

describe("preparations.api — demandes", () => {
  it("envoie la demande à la fonction contrôlée", async () => {
    const sb = fauxSupabase({ rpc: { preparation_demander: "p9" } });
    const id = await demanderPreparation(sb, { vehiculeId: "v1", type: "preparation_complete", souhaiteeLe: "2026-12-19", lieu: "Flins", commentaire: "" });
    expect(id).toBe("p9");
    expect(sb.appels[0].args).toEqual({ p_vehicule: "v1", p_type: "preparation_complete", p_souhaitee_le: "2026-12-19", p_lieu: "Flins", p_commentaire: "", p_reprend: null });
  });
  it("annule une demande", async () => {
    const sb = fauxSupabase();
    await annulerPreparation(sb, "p1");
    expect(sb.appels[0]).toEqual({ rpc: "preparation_annuler", args: { p_preparation: "p1" } });
  });
});

describe("trouverVehicule", () => {
  it("retrouve le véhicule par sa plaque, saisie librement", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1", plaque: "GA-123-AB" }] } });
    expect(await trouverVehicule(sb, "e1", "ga 123 ab")).toEqual({ id: "v1", plaque: "GA-123-AB" });
    expect(sb.appels[0].chaine.appels).toContainEqual(["in", "plaque", ["GA-123-AB"]]);
  });
  it("refuse une plaque mal écrite sans interroger la base", async () => {
    const sb = fauxSupabase();
    await expect(trouverVehicule(sb, "e1", "1234 AB 75")).rejects.toThrow(PlaqueInvalide);
    expect(sb.appels).toHaveLength(0);
  });
  it("dit quand la plaque n'est pas dans le parc", async () => {
    await expect(trouverVehicule(fauxSupabase(), "e1", "HC-640-BN")).rejects.toThrow(VehiculeIntrouvable);
  });
});
