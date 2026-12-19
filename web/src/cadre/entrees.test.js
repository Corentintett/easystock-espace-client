import { describe, expect, it } from "vitest";
import { entreesVisibles, pageAffichee } from "./entrees.js";

const membre = (role, services, perimetre = null) => ({ role, perimetre, espace: { services } });
const pages = (m) => entreesVisibles(m).map((e) => e.page);

describe("entreesVisibles", () => {
  it("montre le contrôle SIV seul aux espaces qui n'ont que lui (par défaut)", () => {
    expect(pages(membre("admin", undefined))).toEqual(["accueil", "controles", "dossiers", "vehicules", "factures", "documents", "import", "equipe"]);
  });
  it("montre les préparations, pas le SIV, à un espace qui n'a que la préparation", () => {
    expect(pages(membre("gestionnaire", ["preparation"]))).toEqual(["preparations", "vehicules", "import"]);
  });
  it("réserve les factures à un admin de tout l'espace", () => {
    expect(pages(membre("admin", ["preparation"], "Nord"))).not.toContain("factures");
    expect(pages(membre("lecture", ["preparation"]))).toEqual(["preparations", "vehicules"]);
  });
  it("réserve les documents à un admin de tout l'espace, quel que soit le service", () => {
    expect(pages(membre("admin", ["preparation"]))).toContain("documents");
    expect(pages(membre("admin", ["controle_siv"], "Nord"))).not.toContain("documents");
    expect(pages(membre("gestionnaire", ["preparation"]))).not.toContain("documents");
  });
});

describe("pageAffichee", () => {
  const entrees = entreesVisibles(membre("gestionnaire", ["preparation"]));
  it("garde une page permise, y compris une fiche", () => {
    expect(pageAffichee("preparation", entrees)).toBe("preparation");
    expect(pageAffichee("vehicules", entrees)).toBe("vehicules");
  });
  it("retombe sur la première page permise", () => expect(pageAffichee("accueil", entrees)).toBe("preparations"));
});
