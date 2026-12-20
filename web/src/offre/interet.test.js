import { describe, expect, it } from "vitest";
import { lienInteret } from "./interet.js";

const objet = (lien) => decodeURIComponent(new URL(lien).searchParams.get("subject"));

describe("lienInteret", () => {
  it("écrit à EasyStock avec le nom de l'espace et le nombre de véhicules", () => {
    const lien = lienInteret("Mondaycar", 240);
    expect(lien.startsWith("mailto:contact@easy-stock.fr?subject=")).toBe(true);
    expect(objet(lien)).toBe("Contrôle des cartes grises – Mondaycar – 240 véhicules");
  });
  it("se passe du nombre quand il n'est pas saisi", () => {
    expect(objet(lienInteret("Mondaycar", null))).toBe("Contrôle des cartes grises – Mondaycar");
  });
  it("encode les caractères qui casseraient le lien", () => {
    expect(lienInteret("A & B ?", 1)).not.toMatch(/[ &?]B/);
    expect(objet(lienInteret("A & B ?", 1))).toBe("Contrôle des cartes grises – A & B ? – 1 véhicule");
  });
});
