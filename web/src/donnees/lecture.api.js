// Lectures : la sécurité par ligne de la base fait le cloisonnement.
import { verifier } from "./verifier.js";

export const TAILLE_PAGE = 50;
const ALERTE = "id, type, etape, ouverte_le, levee_le, vehicule:vehicules(id, plaque, modele, client), responsable:membres(id, nom)";

export async function lireMesEspaces(supabase, userId) {
  return verifier(await supabase.from("membres")
    .select("id, role, nom, email, perimetre, espace:espaces(id, nom, services)").eq("user_id", userId));
}

export async function lireSynthese(supabase, espaceId) {
  return verifier(await supabase.rpc("espace_synthese", { p_espace: espaceId }));
}

export async function lireAlertes(supabase, espaceId) {
  return verifier(await supabase.from("alertes").select(ALERTE)
    .eq("espace_id", espaceId).order("ouverte_le", { ascending: false }));
}

export async function lireControles(supabase, espaceId, { plaque, resultat, depuis, page = 0 } = {}) {
  let requete = supabase.from("controles")
    .select("id, controle_le, resultat, titulaire, certificat_chemin, vehicule:vehicules!inner(id, plaque, prochain_controle_le)", { count: "exact" })
    .eq("espace_id", espaceId);
  if (plaque) requete = requete.ilike("vehicule.plaque", `%${plaque.trim().toUpperCase()}%`);
  if (resultat) requete = requete.eq("resultat", resultat);
  if (depuis) requete = requete.gte("controle_le", depuis);
  const debut = page * TAILLE_PAGE;
  const reponse = await requete.order("controle_le", { ascending: false }).range(debut, debut + TAILLE_PAGE - 1);
  return { lignes: verifier(reponse), total: reponse.count ?? 0 };
}

export async function lireVehicule(supabase, vehiculeId) {
  const [vehicule, controles, alertes] = await Promise.all([
    supabase.from("vehicules").select("*").eq("id", vehiculeId).single(),
    supabase.from("controles").select("id, controle_le, resultat, titulaire, certificat_chemin")
      .eq("vehicule_id", vehiculeId).order("controle_le", { ascending: false }).limit(24),
    supabase.from("alertes").select(`${ALERTE}, notes(id, auteur, texte, cree_le)`)
      .eq("vehicule_id", vehiculeId).order("ouverte_le", { ascending: false }),
  ]);
  return { vehicule: verifier(vehicule), controles: verifier(controles), alertes: verifier(alertes) };
}

export async function lireEquipe(supabase, espaceId) {
  return verifier(await supabase.from("membres")
    .select("id, nom, email, role, perimetre, user_id, derniere_visite").eq("espace_id", espaceId).order("nom"));
}

export async function lirePapiersACorriger(supabase, espaceId) {
  return verifier(await supabase.from("vehicules")
    .select("id, plaque, carte_grise_etat, carte_grise_chemin, carte_grise_note")
    .eq("espace_id", espaceId).neq("carte_grise_etat", "prete").is("sorti_le", null)
    .order("plaque").limit(200));
}

export async function lienFichier(supabase, bucket, chemin) {
  if (!chemin) return null;
  const { signedUrl } = verifier(await supabase.storage.from(bucket).createSignedUrl(chemin, 300));
  return signedUrl;
}

export async function lireAVenir(supabase, espaceId, page = 0) {
  const debut = page * TAILLE_PAGE;
  const reponse = await supabase.from("vehicules")
    .select("id, plaque, client, prochain_controle_le, carte_grise_etat", { count: "exact" })
    .eq("espace_id", espaceId).is("sorti_le", null)
    .order("prochain_controle_le", { ascending: true }).range(debut, debut + TAILLE_PAGE - 1);
  return { lignes: verifier(reponse), total: reponse.count ?? 0 };
}

export async function lireVehicules(supabase, espaceId, { plaque = "", page = 0 } = {}) {
  const debut = page * TAILLE_PAGE;
  let requete = supabase.from("vehicules")
    .select("id, plaque, modele, client, agence, carte_grise_etat, prochain_controle_le, sorti_le", { count: "exact" })
    .eq("espace_id", espaceId);
  if (plaque.trim()) requete = requete.ilike("plaque", `%${plaque.trim().toUpperCase()}%`);
  const reponse = await requete.order("plaque").range(debut, debut + TAILLE_PAGE - 1);
  return { lignes: verifier(reponse), total: reponse.count ?? 0 };
}

export async function lireVehiculesParPlaques(supabase, espaceId, plaques) {
  if (plaques.length === 0) return [];
  return verifier(await supabase.from("vehicules").select("id, plaque")
    .eq("espace_id", espaceId).in("plaque", plaques));
}
