import { describe, expect, it } from "vitest";
import { vuesManquantes, dernierePhotoParVue, compterParStatut, etapesFrise, peutAnnuler, heureDuConstat } from "./preparation.js";

const photo = (vue, deposee_le) => ({ id: `${vue}-${deposee_le}`, vue, deposee_le });

describe("vuesManquantes", () => {
  it("liste les vues obligatoires sans photo", () => {
    expect(vuesManquantes([photo("avant", "1"), photo("emplacement", "2")])).toHaveLength(6);
    expect(vuesManquantes([])).toHaveLength(7);
  });
  it("ne manque rien quand tout est là", () => {
    const toutes = ["avant", "arriere", "gauche", "droite", "interieur_avant", "interieur_arriere", "compteur"];
    expect(vuesManquantes(toutes.map((v) => photo(v, "1")))).toEqual([]);
  });
});

describe("dernierePhotoParVue", () => {
  it("garde la photo la plus récente de chaque vue", () => {
    const parVue = dernierePhotoParVue([photo("avant", "2026-12-18T10:00:00Z"), photo("avant", "2026-12-18T11:00:00Z")]);
    expect(parVue.avant.deposee_le).toBe("2026-12-18T11:00:00Z");
    expect(parVue.compteur).toBeUndefined();
  });
});

describe("compterParStatut", () => {
  it("compte chaque statut, à zéro par défaut", () => {
    const n = compterParStatut([{ statut: "faite" }, { statut: "faite" }, { statut: "non_realisee" }]);
    expect(n).toMatchObject({ faite: 2, non_realisee: 1, demandee: 0 });
  });
});

describe("etapesFrise", () => {
  it("donne les étapes datées dans l'ordre", () => {
    const etapes = etapesFrise({ statut: "faite", demandee_le: "a", planifiee_le: "2026-12-19", commencee_le: "b", cloturee_le: "c" });
    expect(etapes.map((e) => e.libelle)).toEqual(["Demandée", "Planifiée pour le", "Commencée", "Faite"]);
  });
  it("omet les étapes sans date", () => {
    expect(etapesFrise({ statut: "demandee", demandee_le: "a" })).toHaveLength(1);
  });
});

describe("peutAnnuler", () => {
  it("autorise un admin ou un gestionnaire sur une demande non planifiée", () => {
    expect(peutAnnuler({ statut: "demandee" }, "gestionnaire")).toBe(true);
    expect(peutAnnuler({ statut: "planifiee" }, "admin")).toBe(false);
    expect(peutAnnuler({ statut: "demandee" }, "lecture")).toBe(false);
  });
});

describe("heureDuConstat", () => {
  it("prend la clôture, sinon la dernière photo, sinon rien", () => {
    expect(heureDuConstat({ cloturee_le: "c" }, [])).toBe("c");
    expect(heureDuConstat({}, [photo("avant", "2026-12-18T10:00:00Z"), photo("gauche", "2026-12-18T12:00:00Z")])).toBe("2026-12-18T12:00:00Z");
    expect(heureDuConstat({}, [])).toBeNull();
  });
});

describe("ordonnerPhotos", () => {
  it("suit le tour du véhicule, puis l'heure", async () => {
    const { ordonnerPhotos } = await import("./preparation.js");
    const ordre = ordonnerPhotos([photo("emplacement", "1"), photo("compteur", "1"), photo("avant", "2"), photo("avant", "1")]);
    expect(ordre.map((p) => p.id)).toEqual(["avant-1", "avant-2", "compteur-1", "emplacement-1"]);
  });
});
