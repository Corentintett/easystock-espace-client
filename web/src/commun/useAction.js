import { useState } from "react";

// Action d'écriture : en cours, réussie (avec message) ou en erreur visible.
export default function useAction(action, apres = () => {}) {
  const [etat, setEtat] = useState({ statut: "repos" });
  const lancer = async (...args) => {
    setEtat({ statut: "enCours" });
    try {
      const resultat = await action(...args);
      setEtat({ statut: "fait", resultat });
      await apres(resultat);
    } catch (erreur) {
      setEtat({ statut: "erreur", erreur });
    }
  };
  return [etat, lancer];
}
