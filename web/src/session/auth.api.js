// Connexion par lien envoyé par mail : aucun mot de passe à gérer.
import { verifier } from "../donnees/verifier.js";

export class AdresseInvalide extends Error {
  constructor() {
    super("Cette adresse mail n'est pas valide : vérifiez-la et recommencez.");
    this.name = "AdresseInvalide";
  }
}

export function emailValide(email) {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim());
}

export async function envoyerLien(supabase, email, retour) {
  if (!emailValide(email)) throw new AdresseInvalide();
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(), options: { emailRedirectTo: retour },
  });
  return verifier({ data: true, error });
}

export async function seDeconnecter(supabase) {
  const { error } = await supabase.auth.signOut();
  return verifier({ data: true, error });
}
