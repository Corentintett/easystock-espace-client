import { describe, expect, it } from "vitest";
import { typeDocument, TYPES_DOCUMENT, peutVoirDocuments } from "./documents.js";
import { CodeInconnu } from "../commun/libelles.js";

describe("documents", () => {
  it("traduit les types de la base, dans l'ordre de la liste", () => {
    expect(TYPES_DOCUMENT).toEqual(["contrat", "avenant", "pv_remise_cles", "reglement_site", "attestation_assurance", "autre"]);
    expect(typeDocument("pv_remise_cles")).toBe("PV de remise de clés");
  });
  it("refuse un type que le site ne connaît pas", () => expect(() => typeDocument("facture")).toThrow(CodeInconnu));
  it("réserve les documents aux admins de tout l'espace", () => {
    expect(peutVoirDocuments({ role: "admin", perimetre: null })).toBe(true);
    expect(peutVoirDocuments({ role: "admin", perimetre: "Nord" })).toBe(false);
    expect(peutVoirDocuments({ role: "gestionnaire", perimetre: null })).toBe(false);
  });
});
