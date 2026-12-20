import { describe, expect, it } from "vitest";
import { CONTACT, CONTROLE_PONCTUEL, INCLUS, MINIMUM_MENSUEL, PALIERS, PARC_SUR_DEVIS } from "./grille.js";

describe("grille tarifaire du contrôle des cartes grises", () => {
  it("range les paliers du plus petit au plus grand parc", () => {
    expect(PALIERS.map((p) => p.jusqua)).toEqual([100, 500, 2000]);
    expect(PALIERS.map((p) => p.prix)).toEqual([2, 1.5, 1]);
  });
  it("passe sur devis après le dernier palier", () => expect(PARC_SUR_DEVIS).toBe(2001));
  it("fixe le minimum, le contrôle ponctuel et le contact", () => {
    expect(MINIMUM_MENSUEL).toBe(49);
    expect(CONTROLE_PONCTUEL).toBe(2);
    expect(CONTACT).toBe("contact@easy-stock.fr");
  });
  it("liste ce qui est inclus", () => expect(INCLUS).toHaveLength(5));
});
