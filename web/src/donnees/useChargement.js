import { useCallback, useEffect, useState } from "react";

// Charge une donnée asynchrone et expose chargement / prêt / erreur.
export default function useChargement(charger, dependances) {
  const [etat, setEtat] = useState({ statut: "chargement" });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const lancer = useCallback(charger, dependances);

  const recharger = useCallback(async () => {
    setEtat((avant) => (avant.statut === "pret" ? avant : { statut: "chargement" }));
    try {
      setEtat({ statut: "pret", donnees: await lancer() });
    } catch (erreur) {
      setEtat({ statut: "erreur", erreur });
    }
  }, [lancer]);

  useEffect(() => {
    recharger();
  }, [recharger]);

  return { ...etat, recharger };
}
