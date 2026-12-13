import { describe, expect, it } from "vitest";
import { normaliserPlaque, plaqueDuNomDeFichier } from "./plaque.js";

describe("plaque", () => {
  it("met une plaque au format SIV", () => {
    expect(normaliserPlaque(" ga123ab ")).toBe("GA-123-AB");
    expect(normaliserPlaque("GA 123 AB")).toBe("GA-123-AB");
    expect(normaliserPlaque("ga-123-ab")).toBe("GA-123-AB");
  });
  it("refuse ce qui n'est pas une plaque SIV", () => {
    expect(normaliserPlaque("1234 AB 75")).toBeNull();
    expect(normaliserPlaque("")).toBeNull();
    expect(normaliserPlaque(undefined)).toBeNull();
  });
  it("retrouve la plaque dans un nom de fichier", () => {
    expect(plaqueDuNomDeFichier("CG_GA-123-AB_2026.pdf")).toBe("GA-123-AB");
    expect(plaqueDuNomDeFichier("hb907tr.jpg")).toBe("HB-907-TR");
    expect(plaqueDuNomDeFichier("scan_0412.jpg")).toBeNull();
  });
});
