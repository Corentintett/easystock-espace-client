// Connexion par mot de passe et choix du mot de passe (le lien par mail reste
// le chemin de la première connexion et de l'oubli).
import { verifier } from "../donnees/verifier.js";
import { AdresseInvalide, emailValide } from "../session/auth.api.js";

export const LONGUEUR_MINIMALE = 8;

export class IdentifiantsIncorrects extends Error {
  constructor() {
    super("Adresse ou mot de passe incorrect. Pas encore de mot de passe ? Recevez un lien de connexion.");
    this.name = "IdentifiantsIncorrects";
  }
}

export class MotDePasseTropCourt extends Error {
  constructor() {
    super(`Le mot de passe doit faire au moins ${LONGUEUR_MINIMALE} caractères.`);
    this.name = "MotDePasseTropCourt";
  }
}

export class MotsDePasseDifferents extends Error {
  constructor() {
    super("Les deux mots de passe ne sont pas identiques : ressaisissez-les.");
    this.name = "MotsDePasseDifferents";
  }
}

export function verifierMotDePasse(motDePasse, confirmation) {
  if (motDePasse.length < LONGUEUR_MINIMALE) throw new MotDePasseTropCourt();
  if (motDePasse !== confirmation) throw new MotsDePasseDifferents();
}

const refusIdentifiants = (error) => error?.code === "invalid_credentials" || /invalid login credentials/i.test(error?.message ?? "");

export async function seConnecter(supabase, email, motDePasse) {
  if (!emailValide(email)) throw new AdresseInvalide();
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim().toLowerCase(), password: motDePasse });
  if (refusIdentifiants(error)) throw new IdentifiantsIncorrects();
  return verifier({ data: true, error });
}

export async function choisirMotDePasse(supabase, motDePasse, confirmation) {
  verifierMotDePasse(motDePasse, confirmation);
  const { error } = await supabase.auth.updateUser({ password: motDePasse, data: { mot_de_passe_choisi: true } });
  return verifier({ data: true, error });
}
