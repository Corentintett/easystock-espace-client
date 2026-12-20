import { describe, expect, it } from "vitest";
import { alerteCourante, comparaisonTitulaire, descriptionVehicule, identiteVehicule } from "./situation.js";

describe("situation du véhicule", () => {
  it("prend la première alerte non levée", () => {
    expect(alerteCourante([{ id: "1", etape: "levee" }, { id: "2", etape: "en_cours" }]).id).toBe("2");
    expect(alerteCourante([{ id: "1", etape: "levee" }])).toBeNull();
  });
  it("compare le titulaire des deux derniers contrôles", () => {
    const controles = [
      { controle_le: "2026-12-13T03:08:00+01:00", titulaire: "Particulier" },
      { controle_le: "2026-11-12T03:08:00+01:00", titulaire: "Loueur Démo SAS" },
    ];
    expect(comparaisonTitulaire(controles)).toEqual({ avant: { date: "12/11", titulaire: "Loueur Démo SAS" }, maintenant: { date: "13/12", titulaire: "Particulier" } });
  });
  it("ne compare rien avant deux contrôles", () => expect(comparaisonTitulaire([{ titulaire: "X" }])).toBeNull());
  it("décrit le véhicule avec ce qui est connu", () => {
    expect(descriptionVehicule({ modele: "Clio", client: "Transports Rivière", date_premiere_immatriculation: "2023-03-14" }))
      .toBe("Clio · 1re immatriculation 14/03/2023 · client Transports Rivière");
    expect(descriptionVehicule({})).toBe("Modèle inconnu");
  });
});

describe("identiteVehicule", () => {
  it("liste ce qu'on sait du véhicule, dates à la française", () => {
    expect(identiteVehicule({ modele: "Clio", client: "Rivière", date_premiere_immatriculation: "2024-03-02" })).toEqual([
      ["Modèle", "Clio"], ["Client", "Rivière"], ["Agence", "—"], ["1re immatriculation", "02/03/2024"],
    ]);
  });
  it("ajoute la sortie du parc quand il y en a une", () => {
    expect(identiteVehicule({ sorti_le: "2026-12-01" }).at(-1)).toEqual(["Sorti du parc le", "01/12/2026"]);
  });
});
