import { describe, expect, it } from "vitest";
import * as offre from "./index.js";

describe("index de l'offre", () => {
  it("expose la page, l'encart et la règle d'affichage", () => {
    expect(Object.keys(offre).sort()).toEqual(["EncartOffreSiv", "OffreSiv", "PAGE_OFFRE", "aLeControleSiv"]);
  });
});
