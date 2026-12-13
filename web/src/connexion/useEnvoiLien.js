import { useState } from "react";
import { envoyerLien } from "../session/auth.api.js";

export default function useEnvoiLien(supabase, retour) {
  const [etat, setEtat] = useState({ statut: "saisie" });
  const envoyer = async (email) => {
    setEtat({ statut: "envoi" });
    try {
      await envoyerLien(supabase, email, retour);
      setEtat({ statut: "envoye", email: email.trim() });
    } catch (erreur) {
      setEtat({ statut: "erreur", erreur });
    }
  };
  return [etat, envoyer];
}
