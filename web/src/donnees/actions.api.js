// Écritures : toutes passent par les fonctions contrôlées de la base.
import { verifier } from "./verifier.js";

export async function traiterAlerte(supabase, { alerteId, etape, responsableId, note }) {
  return verifier(await supabase.rpc("alerte_traiter", {
    p_alerte: alerteId, p_etape: etape, p_responsable: responsableId || null, p_note: note ?? "",
  }));
}

export async function demanderControle(supabase, vehiculeId) {
  return verifier(await supabase.rpc("controle_demander", { p_vehicule: vehiculeId }));
}

export async function importerFlotte(supabase, espaceId, lignes) {
  return verifier(await supabase.rpc("flotte_importer", { p_espace: espaceId, p_lignes: lignes }));
}

export function nomDeFichierSur(nom) {
  return nom.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
}

export async function deposerCarteGrise(supabase, espaceId, vehiculeId, fichier, horodatage = () => String(Date.now())) {
  const chemin = `${espaceId}/${vehiculeId}/${horodatage()}-${nomDeFichierSur(fichier.name)}`;
  verifier(await supabase.storage.from("cartes-grises").upload(chemin, fichier));
  return verifier(await supabase.rpc("carte_grise_deposer", { p_vehicule: vehiculeId, p_chemin: chemin }));
}

export async function inviterMembre(supabase, espaceId, { email, nom, role, perimetre }) {
  return verifier(await supabase.rpc("membre_inviter", {
    p_espace: espaceId, p_email: email, p_nom: nom, p_role: role, p_perimetre: perimetre ?? "",
  }));
}

export async function modifierMembre(supabase, membreId, { role, perimetre }) {
  return verifier(await supabase.rpc("membre_modifier", { p_membre: membreId, p_role: role, p_perimetre: perimetre ?? "" }));
}

export async function noterVisite(supabase, espaceId) {
  return verifier(await supabase.rpc("visite_noter", { p_espace: espaceId }));
}
