import { describe, expect, it } from "vitest";
import { aLeControleSiv } from "./offre.js";

describe("aLeControleSiv", () => {
  it("le reconnaît dans les services de l'espace", () => {
    expect(aLeControleSiv({ services: ["controle_siv", "preparation"] })).toBe(true);
    expect(aLeControleSiv({ services: ["preparation"] })).toBe(false);
  });
  it("le suppose quand les services ne sont pas connus (premier service)", () => {
    expect(aLeControleSiv({})).toBe(true);
    expect(aLeControleSiv(undefined)).toBe(true);
  });
});
