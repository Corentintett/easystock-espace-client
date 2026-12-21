// Factures : lecture côté client (admins de tout l'espace), dépôt et paiement
// côté atelier. Les PDF sont rangés sous <espace>/factures/.
import { verifier } from "./verifier.js";
import { nomDeFichierSur } from "./actions.api.js";
import { lienStripeValide } from "../factures/factures.js";

const FACTURE = "id, espace_id, numero, emise_le, montant_ht, montant_ttc, statut, payee_le, lien_paiement, chemin, preparations:facture_preparations(preparation_id)";

export class FichierNonPdf extends Error {
  constructor(nom) {
    super(`« ${nom} » n'est pas un PDF : déposez la facture au format PDF.`);
    this.name = "FichierNonPdf";
  }
}

export class LienPaiementInvalide extends Error {
  constructor() {
    super("Collez un lien Stripe en https (buy.stripe.com, invoice.stripe.com ou checkout.stripe.com).");
    this.name = "LienPaiementInvalide";
  }
}

export async function lireFactures(supabase, espaceId) {
  return verifier(await supabase.from("factures").select(FACTURE)
    .eq("espace_id", espaceId).order("emise_le", { ascending: false }));
}

export async function lireToutesFactures(supabase) {
  return verifier(await supabase.from("factures").select(`${FACTURE}, espace:espaces(nom)`)
    .order("emise_le", { ascending: false }).limit(300));
}

export async function lireEspaces(supabase) {
  return verifier(await supabase.from("espaces").select("id, nom").order("nom"));
}

export async function lirePreparationsFaites(supabase, espaceId) {
  return verifier(await supabase.from("preparations").select("id, plaque, type, statut, cloturee_le, factures:facture_preparations(facture_id)")
    .eq("espace_id", espaceId).eq("statut", "faite").order("cloturee_le", { ascending: false }));
}

export const estPdf = (fichier) => fichier.type === "application/pdf" || /\.pdf$/i.test(fichier.name);

export async function deposerFacture(supabase, saisie, horodatage = () => String(Date.now())) {
  const { espaceId, numero, emiseLe, montantHt, montantTtc, fichier, preparations } = saisie;
  if (!estPdf(fichier)) throw new FichierNonPdf(fichier.name);
  const chemin = `${espaceId}/factures/${nomDeFichierSur(numero)}-${horodatage()}.pdf`;
  verifier(await supabase.storage.from("factures").upload(chemin, fichier, { contentType: "application/pdf" }));
  return verifier(await supabase.rpc("facture_deposer", {
    p_espace: espaceId, p_numero: numero, p_emise_le: emiseLe, p_montant_ht: Number(montantHt),
    p_montant_ttc: Number(montantTtc), p_chemin: chemin, p_preparations: preparations,
  }));
}

export async function marquerPayee(supabase, factureId, payeeLe) {
  return verifier(await supabase.rpc("facture_marquer_payee", { p_facture: factureId, p_payee_le: payeeLe }));
}

// Un champ vide retire le lien.
export async function poserLienPaiement(supabase, factureId, saisie) {
  const lien = saisie.trim() || null;
  if (lien && !lienStripeValide(lien)) throw new LienPaiementInvalide();
  return verifier(await supabase.rpc("facture_poser_lien", { p_facture: factureId, p_lien: lien }));
}
