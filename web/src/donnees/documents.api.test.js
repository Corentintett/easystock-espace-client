import { describe, expect, it } from "vitest";
import { fauxSupabase } from "../test/fauxSupabase.js";
import { lireDocuments, lireTousDocuments, deposerDocument, DocumentNonPdf } from "./documents.api.js";

const saisie = { espaceId: "e1", type: "contrat", titre: "Contrat 2026/004 signé", dateDocument: "2026-12-18" };

describe("documents.api — lectures", () => {
  it("lit les documents d'un espace, les plus récents d'abord", async () => {
    const sb = fauxSupabase({ tables: { documents: [{ id: "d1" }] } });
    expect(await lireDocuments(sb, "e1")).toEqual([{ id: "d1" }]);
    expect(sb.appels[0].chaine.appels).toContainEqual(["eq", "espace_id", "e1"]);
    expect(sb.appels[0].chaine.appels).toContainEqual(["order", "date_document", { ascending: false }]);
  });
  it("lit les documents de tous les espaces pour l'atelier, avec le nom de l'espace", async () => {
    const sb = fauxSupabase({ tables: { documents: [{ id: "d1" }] } });
    expect(await lireTousDocuments(sb)).toHaveLength(1);
    expect(sb.appels[0].chaine.appels[0][1]).toContain("espace:espaces(nom)");
  });
  it("fait remonter une erreur de lecture", async () => {
    const sb = fauxSupabase({ erreurs: { documents: { message: "panne" } } });
    await expect(lireDocuments(sb, "e1")).rejects.toThrow("panne");
  });
});

describe("documents.api — dépôt", () => {
  it("range le PDF sous <espace>/documents/ puis enregistre le document", async () => {
    const sb = fauxSupabase({ rpc: { document_deposer: "d9" } });
    const fichier = new File(["%PDF"], "contrat.pdf", { type: "application/pdf" });
    expect(await deposerDocument(sb, { ...saisie, fichier }, () => "123")).toBe("d9");
    expect(sb.appels[0]).toMatchObject({ upload: "documents", chemin: "e1/documents/contrat-2026-004-signe-123.pdf" });
    expect(sb.appels[1].args).toEqual({ p_espace: "e1", p_type: "contrat", p_titre: "Contrat 2026/004 signé",
      p_date: "2026-12-18", p_chemin: "e1/documents/contrat-2026-004-signe-123.pdf" });
  });
  it("refuse un fichier qui n'est pas un PDF, sans rien envoyer", async () => {
    const sb = fauxSupabase();
    await expect(deposerDocument(sb, { ...saisie, fichier: new File(["x"], "pv.jpg") })).rejects.toThrow(DocumentNonPdf);
    expect(sb.appels).toHaveLength(0);
  });
  it("n'enregistre rien si le PDF n'a pas pu être rangé", async () => {
    const sb = fauxSupabase({ erreurs: { upload: { message: "stockage plein" } } });
    const fichier = new File(["%PDF"], "c.pdf", { type: "application/pdf" });
    await expect(deposerDocument(sb, { ...saisie, fichier })).rejects.toThrow("stockage plein");
    expect(sb.appels.some((a) => a.rpc)).toBe(false);
  });
});
