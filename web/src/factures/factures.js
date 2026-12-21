// Règles des factures : calculs purs. La base fait foi pour l'accès ; ces
// règles ne servent qu'à ne pas montrer une page que la base laisserait vide.
import { chercher } from "../commun/libelles.js";

export const statutFacture = chercher({
  a_payer: { libelle: "À payer", ton: "saumon" },
  payee: { libelle: "Payée", ton: "vert" },
}, "statut de facture");

// En centimes pour ne pas cumuler d'erreurs d'arrondi.
export function totalAPayer(factures) {
  const centimes = factures.filter((f) => f.statut === "a_payer")
    .reduce((somme, f) => somme + Math.round(Number(f.montant_ttc) * 100), 0);
  return centimes / 100;
}

export function facturables(preparations) {
  return preparations.filter((p) => p.statut === "faite" && (p.factures ?? []).length === 0);
}

export function peutVoirFactures(membre) {
  return membre.role === "admin" && !membre.perimetre;
}

// Le lien de paiement est une page Stripe en https : jamais un autre site.
const PAGE_STRIPE = /^https:\/\/(buy|invoice|checkout)\.stripe\.com\/\S+$/;
export const lienStripeValide = (lien) => PAGE_STRIPE.test(String(lien ?? "").trim());

export const peutPayer = (f) => f.statut === "a_payer" && lienStripeValide(f.lien_paiement);
