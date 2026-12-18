import { describe, expect, it } from "vitest";
import { milliers, dateCourte, heure, ilYa } from "./formats.js";

const maintenant = new Date("2026-12-13T09:00:00+01:00");

describe("milliers", () => {
  it("sépare les milliers par une espace", () => expect(milliers(12480)).toBe("12 480"));
  it("affiche zéro", () => expect(milliers(0)).toBe("0"));
  it("affiche un tiret si la valeur manque", () => expect(milliers(null)).toBe("—"));
});

describe("dateCourte et heure", () => {
  it("donne jour/mois", () => expect(dateCourte("2026-12-13T03:12:00+01:00")).toBe("13/12"));
  it("donne l'heure à la française", () => expect(heure("2026-12-13T03:12:00+01:00")).toBe("3 h 12"));
  it("renvoie un tiret sans date", () => expect(dateCourte(undefined)).toBe("—"));
});

describe("ilYa", () => {
  it("dit « cette nuit » avant 6 h le jour même", () =>
    expect(ilYa("2026-12-13T03:00:00+01:00", maintenant)).toBe("cette nuit"));
  it("dit « aujourd'hui » plus tard le jour même", () =>
    expect(ilYa("2026-12-13T08:00:00+01:00", maintenant)).toBe("aujourd'hui"));
  it("dit « hier »", () => expect(ilYa("2026-12-12T15:00:00+01:00", maintenant)).toBe("hier"));
  it("compte les jours au-delà", () =>
    expect(ilYa("2026-12-10T15:00:00+01:00", maintenant)).toBe("il y a 3 j"));
  it("renvoie un tiret sans date", () => expect(ilYa(null, maintenant)).toBe("—"));
});

describe("pluriel", () => {
  it("accorde selon le nombre", async () => {
    const { pluriel } = await import("./formats.js");
    expect(pluriel(1, "véhicule")).toBe("1 véhicule");
    expect(pluriel(1240, "véhicule")).toBe("1 240 véhicules");
    expect(pluriel(0, "fichier")).toBe("0 fichier");
    expect(pluriel(2, "carte grise", "cartes grises")).toBe("2 cartes grises");
  });
});

describe("jour, euros et dateDuJour", () => {
  it("donne la date complète", async () => {
    const { jour } = await import("./formats.js");
    expect(jour("2026-12-19")).toBe("19/12/2026");
    expect(jour(null)).toBe("—");
  });
  it("écrit un montant en euros à la française", async () => {
    const { euros } = await import("./formats.js");
    expect(euros(1234.5)).toBe("1 234,50 €");
    expect(euros("120.00")).toBe("120,00 €");
    expect(euros(undefined)).toBe("—");
  });
  it("donne le jour de Paris au format des champs date", async () => {
    const { dateDuJour } = await import("./formats.js");
    expect(dateDuJour(new Date("2026-12-18T23:30:00Z"))).toBe("2026-12-19");
  });
});
