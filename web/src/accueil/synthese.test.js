import { describe, expect, it } from "vitest";
import { cartesSynthese, papiersAVerifier, prochainsControles, titreDuJour, alertesPrioritaires } from "./synthese.js";

const synthese = {
  vehicules: 12480, alertes_ouvertes: 23, nouvelles: 8, levees_mois: 11, delai_moyen_jours: 9,
  papiers: { manquante: 92, illisible: 41, autre_vehicule: 14, prete: 12333 },
  nuit: { en_regle: 2117, vole: 2, sans_reponse: 15 }, prochains_7_jours: 14900, demandes_en_attente: 3,
};

describe("synthèse de l'accueil", () => {
  it("fait les quatre cartes de chiffres", () => {
    const cartes = cartesSynthese(synthese);
    expect(cartes.map((c) => c.valeur)).toEqual(["12 480", "23", "147", "11"]);
    expect(cartes[1].detail).toBe("dont 8 nouvelles");
    expect(cartes[3].detail).toBe("délai moyen : 9 jours");
  });
  it("tient sans aucune donnée (espace neuf)", () => {
    const cartes = cartesSynthese({ vehicules: 0, alertes_ouvertes: 0, nouvelles: 0, levees_mois: 0, papiers: null, nuit: null });
    expect(cartes[2].valeur).toBe("0");
    expect(cartes[3].detail).toBe("aucune levée récente");
  });
  it("liste les papiers à vérifier et les prochains contrôles", () => {
    expect(papiersAVerifier(synthese)).toEqual([
      { libelle: "Carte grise absente", nombre: "92" }, { libelle: "Scan illisible", nombre: "41" },
      { libelle: "Carte grise d'un autre véhicule", nombre: "14" }]);
    expect(prochainsControles(synthese)[0]).toEqual({ libelle: "Les 7 prochains jours", nombre: "14 900" });
  });
  it("titre selon le nombre de nouvelles alertes", () => {
    expect(titreDuJour(8)).toBe("8 alertes à traiter");
    expect(titreDuJour(1)).toBe("1 alerte à traiter");
    expect(titreDuJour(0)).toBe("Rien de neuf à traiter");
  });
});

describe("alertesPrioritaires", () => {
  const alertes = [
    { id: "1", type: "immobilisation", etape: "en_cours", responsable: { id: "m1" } },
    { id: "2", type: "vole", etape: "nouvelle", responsable: null },
    { id: "3", type: "gage", etape: "levee", responsable: null },
    { id: "4", type: "gage", etape: "nouvelle", responsable: { id: "m1" } },
  ];
  it("garde les ouvertes, les nouvelles et les plus graves d'abord", () => {
    expect(alertesPrioritaires(alertes).map((a) => a.id)).toEqual(["2", "4", "1"]);
  });
  it("filtre celles assignées à moi", () => {
    expect(alertesPrioritaires(alertes, "m1").map((a) => a.id)).toEqual(["4", "1"]);
  });
  it("rend une liste vide sans alertes", () => expect(alertesPrioritaires([])).toEqual([]));
});
