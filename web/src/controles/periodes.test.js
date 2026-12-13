import { describe, expect, it } from "vitest";
import { depuisPeriode, libelleProchain, statsControles } from "./periodes.js";

const maintenant = new Date("2026-12-13T09:00:00Z");

describe("periodes", () => {
  it("convertit une période en date de début", () => {
    expect(depuisPeriode("7j", maintenant)).toBe("2026-12-06T09:00:00.000Z");
    expect(depuisPeriode("nuit", maintenant)).toBe("2026-12-12T21:00:00.000Z");
    expect(depuisPeriode("tout", maintenant)).toBeNull();
  });
  it("refuse une période inconnue", () => expect(() => depuisPeriode("an", maintenant)).toThrow(/Période/));
  it("dit quand repasse un véhicule", () => {
    expect(libelleProchain("2026-12-14", maintenant)).toBe("demain");
    expect(libelleProchain("2027-01-12", maintenant)).toBe("12/01");
    expect(libelleProchain(null, maintenant)).toBe("à planifier");
  });
  it("résume la nuit et le mois", () => {
    const s = statsControles({ vehicules: 200, controles_30_jours: 198, nuit: { en_regle: 10, vole: 1, gage: 1, sans_reponse: 2 } });
    expect(s[0]).toEqual({ titre: "Dernière nuit", valeur: "14 vérifiées", detail: "10 en règle · 2 alertes · 2 sans réponse" });
    expect(s[1].detail).toBe("99 % du parc contrôlé");
  });
  it("tient sur un parc vide", () => {
    expect(statsControles({ vehicules: 0, controles_30_jours: 0, nuit: null })[1].detail).toBe("aucun véhicule suivi");
  });
});
