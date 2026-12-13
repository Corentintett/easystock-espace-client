// Réponse Supabase → données, ou erreur typée qui remonte.
export class ErreurDonnees extends Error {
  constructor(message, code) {
    super(message);
    this.name = "ErreurDonnees";
    this.code = code;
  }
}

export class AccesRefuse extends ErreurDonnees {
  constructor(message) {
    super(message, "42501");
    this.name = "AccesRefuse";
  }
}

export function verifier({ data, error }) {
  if (!error) return data;
  if (error.code === "42501") throw new AccesRefuse(error.message);
  throw new ErreurDonnees(error.message ?? "Erreur inconnue de la base", error.code);
}
