import { describe, expect, it } from "vitest";
import { trierAtelier } from "./ordre.js";

const p = (id, statut, souhaitee_le, planifiee_le = null) => ({ id, statut, souhaitee_le, planifiee_le });

describe("trierAtelier", () => {
  it("met en tête l'en cours, puis le planifié par date de passage, puis les demandes", () => {
    const { aFaire } = trierAtelier([
      p("d", "demandee", "2026-12-20"), p("pl2", "planifiee", "2026-12-19", "2026-12-21"),
      p("ec", "en_cours", "2026-12-25"), p("pl1", "planifiee", "2026-12-30", "2026-12-19"),
    ]);
    expect(aFaire.map((x) => x.id)).toEqual(["ec", "pl1", "pl2", "d"]);
  });
  it("range les préparations closes à part, les plus récentes d'abord", () => {
    const { closes } = trierAtelier([
      { id: "a", statut: "faite", cloturee_le: "2026-12-10" }, { id: "b", statut: "non_realisee", cloturee_le: "2026-12-12" },
    ]);
    expect(closes.map((x) => x.id)).toEqual(["b", "a"]);
  });
  it("tient sur une liste vide", () => expect(trierAtelier([])).toEqual({ aFaire: [], closes: [] }));
});
