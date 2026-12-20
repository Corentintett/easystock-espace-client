import { describe, expect, it } from "vitest";
import { avecServices, servicesDemandes } from "./servicesDemo.js";
import { creerJeuDemo } from "./jeuDemo.js";

describe("servicesDemandes", () => {
  it("lit ?services=preparation dans l'adresse", () => expect(servicesDemandes("?services=preparation")).toEqual(["preparation"]));
  it("garde les services du jeu sans paramètre", () => expect(servicesDemandes("")).toBeNull());
  it("ignore un service inconnu", () => expect(servicesDemandes("?services=autre,preparation")).toEqual(["preparation"]));
});

describe("avecServices", () => {
  it("change les services de l'espace de chaque membre, sans toucher au jeu d'origine", () => {
    const jeu = creerJeuDemo();
    const modifie = avecServices(jeu, ["preparation"]);
    expect(modifie.tables.membres.every((m) => m.espace.services.join() === "preparation")).toBe(true);
    expect(jeu.tables.membres[0].espace.services).toEqual(["controle_siv", "preparation"]);
  });
  it("rend le jeu tel quel sans services demandés", () => {
    const jeu = creerJeuDemo();
    expect(avecServices(jeu, null)).toBe(jeu);
  });
});
