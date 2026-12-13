import { useState } from "react";
import { lireClasseur } from "./lireFlotte.js";

// Lit le fichier choisi et en donne l'aperçu, avant tout envoi.
export default function useLectureFlotte(lire = lireClasseur) {
  const [apercu, setApercu] = useState(null);
  const [erreur, setErreur] = useState(null);
  const choisir = async (fichier) => {
    setErreur(null);
    setApercu(null);
    if (!fichier) return;
    try {
      setApercu({ nom: fichier.name, ...lire(await fichier.arrayBuffer()) });
    } catch (e) {
      setErreur(e);
    }
  };
  return { apercu, erreur, choisir };
}
