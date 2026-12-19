import { describe, expect, it } from "vitest";
import { tailleFichier } from "./taille.js";

describe("tailleFichier", () => {
  it("écrit la taille en o, Ko ou Mo", () => {
    expect(tailleFichier(16)).toBe("16 o");
    expect(tailleFichier(2048)).toBe("2 Ko");
    expect(tailleFichier(3.4 * 1024 * 1024)).toBe("3,4 Mo");
  });
  it("ne plante pas sur une taille absente ou fausse", () => {
    expect(tailleFichier(undefined)).toBe("");
    expect(tailleFichier(-1)).toBe("");
  });
});
