// Atelier EasyStock : lectures de toutes les demandes et actions de l'opérateur,
// toutes par les fonctions contrôlées de la base.
import { verifier } from "./verifier.js";
import { PREPARATION } from "./preparations.api.js";

export async function lireOperateur(supabase, userId) {
  const lignes = verifier(await supabase.from("operateurs").select("nom").eq("user_id", userId));
  return lignes[0] ?? null;
}

export async function lireDemandesAtelier(supabase) {
  return verifier(await supabase.from("preparations").select(PREPARATION)
    .order("souhaitee_le", { ascending: true }).limit(300));
}

const action = (nom) => async (supabase, id, args = {}) =>
  verifier(await supabase.rpc(nom, { p_preparation: id, ...args }));
const planifier = action("preparation_planifier");
const refuser = action("preparation_refuser");
const constater = action("preparation_constater_absence");

export const planifierPreparation = (supabase, id, le) => planifier(supabase, id, { p_le: le });
export const commencerPreparation = action("preparation_commencer");
export const refuserPreparation = (supabase, id, motif) => refuser(supabase, id, { p_motif: motif });
export const terminerPreparation = action("preparation_terminer");
export const constaterAbsence = (supabase, id, { motif, note }) => constater(supabase, id, { p_motif: motif, p_note: note ?? "" });

export async function deposerPhoto(supabase, preparation, vue, fichier, horodatage = () => String(Date.now())) {
  const { id, espace_id: espaceId, vehicule_id: vehiculeId } = preparation;
  const chemin = `${espaceId}/${vehiculeId}/preparations/${id}/${vue}-${horodatage()}.jpg`;
  verifier(await supabase.storage.from("preparations").upload(chemin, fichier, { contentType: "image/jpeg" }));
  const priseLe = fichier.lastModified ? new Date(fichier.lastModified).toISOString() : null;
  return verifier(await supabase.rpc("preparation_photo_ajouter", {
    p_preparation: id, p_vue: vue, p_chemin: chemin, p_prise_le: priseLe,
  }));
}
