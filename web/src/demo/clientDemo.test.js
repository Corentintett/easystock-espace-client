import { describe, expect, it } from "vitest";
import { clientDemo } from "./clientDemo.js";
import { lireMesEspaces, lireVehicule } from "../donnees/lecture.api.js";

describe("clientDemo", () => {
  it("ouvre une session et l'espace de démonstration", async () => {
    const sb = clientDemo();
    const { data } = await sb.auth.getSession();
    const membres = await lireMesEspaces(sb, data.session.user.id);
    expect(membres.map((m) => m.nom)).toEqual(["Camille Martin"]);
  });
  it("lit la fiche du véhicule demandé, pas une autre", async () => {
    const fiche = await lireVehicule(clientDemo(), "v2");
    expect(fiche.vehicule.plaque).toBe("FX-482-KL");
    expect(fiche.controles).toHaveLength(2);
  });
  it("tient sur un jeu vide", async () => {
    expect(await lireMesEspaces(clientDemo({ tables: {}, rpc: {} }), "demo")).toEqual([]);
  });
});

describe("clientDemo, préparations", () => {
  it("ouvre l'atelier pour le compte EasyStock", async () => {
    const { lireOperateur } = await import("../donnees/atelier.api.js");
    expect(await lireOperateur(clientDemo(undefined, "atelier"), "atelier")).toEqual({ user_id: "atelier", nom: "Corentin" });
    expect(await lireOperateur(clientDemo(), "demo")).toBeNull();
  });
  it("garde une demande faite dans la démo", async () => {
    const { demanderPreparation, lirePreparations } = await import("../donnees/preparations.api.js");
    const sb = clientDemo();
    const avant = (await lirePreparations(sb, "espace-demo")).length;
    await demanderPreparation(sb, { vehiculeId: "v6", type: "preparation_complete", souhaiteeLe: "2026-12-30", lieu: "Flins" });
    expect(await lirePreparations(sb, "espace-demo")).toHaveLength(avant + 1);
  });
  it("montre une image pour une photo de démo", async () => {
    const { lienFichier } = await import("../donnees/lecture.api.js");
    expect(await lienFichier(clientDemo(), "preparations", "e/d4/preparations/avant.jpg")).toMatch(/^data:image\/svg/);
  });
});
