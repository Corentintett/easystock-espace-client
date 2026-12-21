import { useState } from "react";
import { seConnecter } from "../motdepasse/index.js";

// La réussite n'a rien à afficher : la session ouverte remplace l'écran.
export default function useConnexion(supabase) {
  const [etat, setEtat] = useState({ statut: "saisie" });
  const connecter = async (email, motDePasse) => {
    setEtat({ statut: "envoi" });
    try {
      await seConnecter(supabase, email, motDePasse);
      setEtat({ statut: "connecte" });
    } catch (erreur) {
      setEtat({ statut: "erreur", erreur });
    }
  };
  return [etat, connecter];
}
