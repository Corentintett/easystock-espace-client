// Préparations côté client : lectures (cloisonnées par la base) et demandes
// (fonctions contrôlées). L'atelier relit aussi une préparation par lirePreparation.
import { verifier } from "./verifier.js";
import { lireVehiculesParPlaques } from "./lecture.api.js";
import { normaliserPlaque } from "../import/plaque.js";

export const PREPARATION = "id, espace_id, vehicule_id, plaque, modele, type, souhaitee_le, lieu, commentaire, statut, "
  + "demandee_le, planifiee_le, commencee_le, cloturee_le, operateur, motif, motif_non_realisation, reprend_id, espace:espaces(nom)";

export class PlaqueInvalide extends Error {
  constructor(saisie) {
    super(`« ${saisie} » n'est pas une plaque au format AA-123-AA.`);
    this.name = "PlaqueInvalide";
  }
}

export class VehiculeIntrouvable extends Error {
  constructor(plaque) {
    super(`${plaque} n'est pas dans votre parc. Importez-le d'abord depuis la page Import.`);
    this.name = "VehiculeIntrouvable";
  }
}

export async function lirePreparations(supabase, espaceId) {
  return verifier(await supabase.from("preparations").select(PREPARATION)
    .eq("espace_id", espaceId).order("demandee_le", { ascending: false }).limit(200));
}

export async function lirePreparation(supabase, id) {
  const [preparation, photos, factures] = await Promise.all([
    supabase.from("preparations").select(PREPARATION).eq("id", id).single(),
    supabase.from("preparation_photos").select("id, vue, chemin, prise_le, deposee_le, deposee_par")
      .eq("preparation_id", id).order("deposee_le"),
    supabase.from("facture_preparations").select("facture:factures(id, numero, statut, chemin)").eq("preparation_id", id),
  ]);
  return { preparation: verifier(preparation), photos: verifier(photos), factures: verifier(factures).map((l) => l.facture) };
}

export async function trouverVehicule(supabase, espaceId, saisie) {
  const plaque = normaliserPlaque(saisie);
  if (!plaque) throw new PlaqueInvalide(saisie);
  const [vehicule] = await lireVehiculesParPlaques(supabase, espaceId, [plaque]);
  if (!vehicule) throw new VehiculeIntrouvable(plaque);
  return vehicule;
}

export async function demanderPreparation(supabase, { vehiculeId, type, souhaiteeLe, lieu, commentaire, reprendId }) {
  return verifier(await supabase.rpc("preparation_demander", {
    p_vehicule: vehiculeId, p_type: type, p_souhaitee_le: souhaiteeLe, p_lieu: lieu,
    p_commentaire: commentaire ?? "", p_reprend: reprendId ?? null,
  }));
}

export async function annulerPreparation(supabase, id) {
  return verifier(await supabase.rpc("preparation_annuler", { p_preparation: id }));
}
