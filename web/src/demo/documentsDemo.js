// Documents fictifs de la démo : le contrat signé et le PV de remise de clés.
import { instantDecale, jourDecale } from "./datesDemo.js";

const E = "espace-demo";

export function creerDocumentsDemo(maintenant) {
  const document = (id, type, titre, jours) => ({
    id, espace_id: E, type, titre, date_document: jourDecale(maintenant, jours), chemin: `${E}/documents/${id}.pdf`,
    deposee_le: instantDecale(maintenant, jours, 2), deposee_par: "Corentin", espace: { nom: "Loueur Démo SAS" },
  });
  return [document("doc-2", "pv_remise_cles", "PV de remise des clés, bips et codes", -3),
    document("doc-1", "contrat", "Contrat de prestation signé", -5)];
}
