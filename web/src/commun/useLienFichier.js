import { useState } from "react";
import { lienFichier } from "../donnees/lecture.api.js";

// Ouvre un fichier privé par un lien signé de 5 minutes.
export default function useLienFichier(supabase, ouvrir = (url) => window.open(url, "_blank", "noopener")) {
  const [erreur, setErreur] = useState(null);
  const ouvrirFichier = async (bucket, chemin) => {
    setErreur(null);
    try {
      ouvrir(await lienFichier(supabase, bucket, chemin));
    } catch (e) {
      setErreur(e);
    }
  };
  return { ouvrirFichier, erreur };
}
