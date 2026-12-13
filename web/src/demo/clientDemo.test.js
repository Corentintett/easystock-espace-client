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
