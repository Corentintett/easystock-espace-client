import { describe, expect, it } from "vitest";
import { fauxSupabase } from "../test/fauxSupabase.js";
import { lireFactures, lireToutesFactures, lireEspaces, lirePreparationsFaites, deposerFacture, marquerPayee, poserLienPaiement, FichierNonPdf, LienPaiementInvalide, estPdf } from "./factures.api.js";

const saisie = { espaceId: "e1", numero: "F 2026/001", emiseLe: "2026-12-18", montantHt: "100", montantTtc: "120", preparations: ["p1"] };

describe("factures.api — lectures", () => {
  it("lit les factures d'un espace, les plus récentes d'abord", async () => {
    const sb = fauxSupabase({ tables: { factures: [{ id: "f1" }] } });
    expect(await lireFactures(sb, "e1")).toEqual([{ id: "f1" }]);
    expect(sb.appels[0].chaine.appels).toContainEqual(["eq", "espace_id", "e1"]);
  });
  it("lit toutes les factures, les espaces et les préparations faites, pour l'atelier", async () => {
    const sb = fauxSupabase({ tables: { factures: [{ id: "f1" }], espaces: [{ id: "e1" }], preparations: [{ id: "p1" }] } });
    expect(await lireToutesFactures(sb)).toHaveLength(1);
    expect(await lireEspaces(sb)).toEqual([{ id: "e1" }]);
    expect(await lirePreparationsFaites(sb, "e1")).toHaveLength(1);
    expect(sb.appels[2].chaine.appels).toContainEqual(["eq", "statut", "faite"]);
  });
});

describe("estPdf", () => {
  it("reconnaît un PDF par son type ou son extension", () => {
    expect(estPdf(new File(["%PDF"], "c", { type: "application/pdf" }))).toBe(true);
    expect(estPdf(new File(["%PDF"], "CONTRAT.PDF"))).toBe(true);
  });
  it("refuse une image ou un document Word", () => {
    expect(estPdf(new File(["x"], "pv.jpg", { type: "image/jpeg" }))).toBe(false);
    expect(estPdf(new File(["x"], "c.docx"))).toBe(false);
  });
});

describe("factures.api — dépôt", () => {
  it("range le PDF sous <espace>/factures/ puis enregistre la facture", async () => {
    const sb = fauxSupabase({ rpc: { facture_deposer: "f9" } });
    const fichier = new File(["%PDF"], "facture.pdf", { type: "application/pdf" });
    expect(await deposerFacture(sb, { ...saisie, fichier }, () => "123")).toBe("f9");
    expect(sb.appels[0]).toMatchObject({ upload: "factures", chemin: "e1/factures/f-2026-001-123.pdf" });
    expect(sb.appels[1].args).toEqual({ p_espace: "e1", p_numero: "F 2026/001", p_emise_le: "2026-12-18", p_montant_ht: 100,
      p_montant_ttc: 120, p_chemin: "e1/factures/f-2026-001-123.pdf", p_preparations: ["p1"] });
  });
  it("refuse un fichier qui n'est pas un PDF, sans rien envoyer", async () => {
    const sb = fauxSupabase();
    await expect(deposerFacture(sb, { ...saisie, fichier: new File(["x"], "f.docx") })).rejects.toThrow(FichierNonPdf);
    expect(sb.appels).toHaveLength(0);
  });
  it("marque une facture payée", async () => {
    const sb = fauxSupabase();
    await marquerPayee(sb, "f1", "2026-12-18");
    expect(sb.appels[0]).toEqual({ rpc: "facture_marquer_payee", args: { p_facture: "f1", p_payee_le: "2026-12-18" } });
  });
});

describe("factures.api — lien de paiement", () => {
  it("lit le lien de paiement avec la facture", async () => {
    const sb = fauxSupabase({ tables: { factures: [] } });
    await lireFactures(sb, "e1");
    expect(sb.appels[0].chaine.appels[0][1]).toContain("lien_paiement");
  });
  it("pose un lien Stripe, sans les espaces autour", async () => {
    const sb = fauxSupabase();
    await poserLienPaiement(sb, "f1", " https://buy.stripe.com/test_1 ");
    expect(sb.appels[0]).toEqual({ rpc: "facture_poser_lien", args: { p_facture: "f1", p_lien: "https://buy.stripe.com/test_1" } });
  });
  it("retire le lien quand le champ est vide", async () => {
    const sb = fauxSupabase();
    await poserLienPaiement(sb, "f1", "  ");
    expect(sb.appels[0].args).toEqual({ p_facture: "f1", p_lien: null });
  });
  it("refuse un lien qui n'est pas une page Stripe, sans rien envoyer", async () => {
    const sb = fauxSupabase();
    await expect(poserLienPaiement(sb, "f1", "https://pirate.fr/payer")).rejects.toThrow(LienPaiementInvalide);
    expect(sb.appels).toHaveLength(0);
  });
});
