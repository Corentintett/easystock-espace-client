// Documents du client : lecture côté client (admins de tout l'espace) et dépôt
// côté atelier. Les PDF sont rangés sous <espace>/documents/.
import { verifier } from "./verifier.js";
import { nomDeFichierSur } from "./actions.api.js";
import { estPdf } from "./factures.api.js";

const DOCUMENT = "id, espace_id, type, titre, date_document, chemin, deposee_le, deposee_par";

export class DocumentNonPdf extends Error {
  constructor(nom) {
    super(`« ${nom} » n'est pas un PDF : déposez le document au format PDF.`);
    this.name = "DocumentNonPdf";
  }
}

export async function lireDocuments(supabase, espaceId) {
  return verifier(await supabase.from("documents").select(DOCUMENT)
    .eq("espace_id", espaceId).order("date_document", { ascending: false }));
}

export async function lireTousDocuments(supabase) {
  return verifier(await supabase.from("documents").select(`${DOCUMENT}, espace:espaces(nom)`)
    .order("deposee_le", { ascending: false }).limit(300));
}

export async function deposerDocument(supabase, saisie, horodatage = () => String(Date.now())) {
  const { espaceId, type, titre, dateDocument, fichier } = saisie;
  if (!estPdf(fichier)) throw new DocumentNonPdf(fichier.name);
  const chemin = `${espaceId}/documents/${nomDeFichierSur(titre)}-${horodatage()}.pdf`;
  verifier(await supabase.storage.from("documents").upload(chemin, fichier, { contentType: "application/pdf" }));
  return verifier(await supabase.rpc("document_deposer", {
    p_espace: espaceId, p_type: type, p_titre: titre, p_date: dateDocument, p_chemin: chemin,
  }));
}
