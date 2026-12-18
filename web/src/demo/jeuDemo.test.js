import { describe, expect, it } from "vitest";
import { creerJeuDemo, JEU_DEMO } from "./jeuDemo.js";

describe("creerJeuDemo", () => {
  it("donne un jeu neuf, que les actions de la démo modifient sans toucher l'original", () => {
    const jeu = creerJeuDemo(new Date("2026-12-18T10:00:00Z"));
    jeu.rpc.preparation_demander({ p_vehicule: "v1", p_type: "preparation_complete", p_souhaitee_le: "2026-12-19", p_lieu: "Flins" });
    expect(jeu.tables.preparations[0].plaque).toBe("GA-123-AB");
    expect(creerJeuDemo().tables.preparations).toHaveLength(jeu.tables.preparations.length - 1);
    expect(jeu.tables.vehicules[0]).not.toBe(JEU_DEMO.tables.vehicules[0]);
  });
  it("ouvre l'espace de démo avec les deux services", () => {
    expect(creerJeuDemo().tables.membres[0].espace.services).toEqual(["controle_siv", "preparation"]);
  });
});
