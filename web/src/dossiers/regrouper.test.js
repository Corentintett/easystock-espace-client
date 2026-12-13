import { describe, expect, it } from "vitest";
import { colonnesParEtape, bilanParType, detailCarte } from "./regrouper.js";

const maintenant = new Date("2026-12-13T09:00:00+01:00");
const alertes = [
  { id: "1", type: "vole", etape: "nouvelle", ouverte_le: "2026-12-13T03:00:00+01:00", levee_le: null, responsable: null },
  { id: "2", type: "vole", etape: "levee", ouverte_le: "2026-12-03T03:00:00+01:00", levee_le: "2026-12-09T10:00:00+01:00", responsable: { nom: "Julien Roux" } },
  { id: "3", type: "gage", etape: "levee", ouverte_le: "2026-10-01T03:00:00+01:00", levee_le: "2026-11-02T10:00:00+01:00", responsable: null },
  { id: "4", type: "gage", etape: "attente_siv", ouverte_le: "2026-12-01T03:00:00+01:00", levee_le: null, responsable: null },
];

describe("regrouper", () => {
  it("range les alertes par étape, levées du mois seulement", () => {
    const colonnes = colonnesParEtape(alertes, maintenant);
    expect(colonnes.map((c) => [c.libelle, c.alertes.map((a) => a.id)])).toEqual([
      ["Nouvelles", ["1"]], ["En cours", []], ["Attente du SIV", ["4"]], ["Levées", ["2"]]]);
  });
  it("fait le bilan par type avec le délai moyen", () => {
    const bilan = bilanParType(alertes, maintenant);
    expect(bilan[0]).toMatchObject({ libelle: "Véhicule volé", ouverts: 1, leveesMois: 1, delaiMoyen: "6 j" });
    expect(bilan.find((b) => b.type === "gage")).toMatchObject({ ouverts: 1, leveesMois: 0, delaiMoyen: "32 j" });
    expect(bilan.find((b) => b.type === "immobilisation").delaiMoyen).toBe("—");
  });
  it("décrit la carte d'une alerte selon son étape", () => {
    expect(detailCarte(alertes[0], maintenant)).toBe("cette nuit · à assigner");
    expect(detailCarte(alertes[1], maintenant)).toBe("levée le 09/12 · 6 j");
  });
  it("tient sans alerte", () => expect(colonnesParEtape([], maintenant)[0].alertes).toEqual([]));
});
