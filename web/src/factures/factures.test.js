import { describe, expect, it } from "vitest";
import { statutFacture, totalAPayer, facturables, peutVoirFactures, lienStripeValide, peutPayer } from "./factures.js";
import { CodeInconnu } from "../commun/libelles.js";

describe("factures", () => {
  it("traduit le statut", () => {
    expect(statutFacture("a_payer")).toEqual({ libelle: "À payer", ton: "saumon" });
    expect(() => statutFacture("annulee")).toThrow(CodeInconnu);
  });
  it("additionne le TTC restant à payer, au centime", () => {
    const f = [{ statut: "a_payer", montant_ttc: "120.10" }, { statut: "a_payer", montant_ttc: 0.2 }, { statut: "payee", montant_ttc: 50 }];
    expect(totalAPayer(f)).toBe(120.3);
    expect(totalAPayer([])).toBe(0);
  });
  it("ne propose que les préparations faites et pas encore facturées", () => {
    const preps = [{ id: "a", statut: "faite", factures: [] }, { id: "b", statut: "faite", factures: [{ facture_id: "f" }] },
      { id: "c", statut: "non_realisee", factures: [] }];
    expect(facturables(preps).map((p) => p.id)).toEqual(["a"]);
  });
  it("réserve les factures aux admins de tout l'espace", () => {
    expect(peutVoirFactures({ role: "admin", perimetre: null })).toBe(true);
    expect(peutVoirFactures({ role: "admin", perimetre: "Nord" })).toBe(false);
    expect(peutVoirFactures({ role: "lecture", perimetre: null })).toBe(false);
  });
  it("n'admet qu'une page Stripe en https", () => {
    expect(lienStripeValide("https://buy.stripe.com/test_14k5mN0aB")).toBe(true);
    expect(lienStripeValide(" https://invoice.stripe.com/i/acct_1/x ")).toBe(true);
    expect(lienStripeValide("https://buy.stripe.com.pirate.fr/x")).toBe(false);
    expect(lienStripeValide("http://buy.stripe.com/x")).toBe(false);
    expect(lienStripeValide("javascript:alert(1)")).toBe(false);
    expect(lienStripeValide(undefined)).toBe(false);
  });
  it("propose de payer une facture à payer qui a un lien Stripe", () => {
    const lien = "https://buy.stripe.com/x";
    expect(peutPayer({ statut: "a_payer", lien_paiement: lien })).toBe(true);
    expect(peutPayer({ statut: "payee", lien_paiement: lien })).toBe(false);
    expect(peutPayer({ statut: "a_payer", lien_paiement: null })).toBe(false);
  });
});
