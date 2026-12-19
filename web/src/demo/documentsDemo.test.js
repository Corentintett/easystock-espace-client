import { describe, expect, it } from "vitest";
import { creerDocumentsDemo } from "./documentsDemo.js";
import { typeDocument } from "../documents/documents.js";

describe("documents de la démo", () => {
  const documents = creerDocumentsDemo(new Date("2026-12-18T10:00:00Z"));
  it("range le contrat et le PV de remise de clés dans l'espace de démo", () => {
    expect(documents.map((d) => d.type)).toEqual(["pv_remise_cles", "contrat"]);
    expect(documents.every((d) => d.chemin.startsWith("espace-demo/documents/"))).toBe(true);
  });
  it("n'utilise que des types connus du site", () => {
    expect(() => documents.forEach((d) => typeDocument(d.type))).not.toThrow();
  });
});
