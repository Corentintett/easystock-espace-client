import { useState } from "react";
import { lireVehiculesParPlaques } from "../donnees/lecture.api.js";
import { deposerCarteGrise } from "../donnees/actions.api.js";
import { plaqueDuNomDeFichier } from "./plaque.js";
import { deposerLot, rattacherFichiers } from "./rattacher.js";

export default function useDepotCartesGrises(supabase, espaceId, onFini = () => {}) {
  const [etat, setEtat] = useState({ statut: "attente" });
  const deposer = async (fichiers) => {
    setEtat({ statut: "rattachement" });
    try {
      const plaques = [...new Set(fichiers.map((f) => plaqueDuNomDeFichier(f.name)).filter(Boolean))];
      const { prets, refuses } = rattacherFichiers(fichiers, await lireVehiculesParPlaques(supabase, espaceId, plaques));
      const avancement = (fait, total) => setEtat({ statut: "envoi", fait, total, refuses });
      const bilan = await deposerLot(prets, (id, f) => deposerCarteGrise(supabase, espaceId, id, f), avancement);
      setEtat({ statut: "fini", ...bilan, refuses });
      onFini();
    } catch (erreur) {
      setEtat({ statut: "erreur", erreur });
    }
  };
  return [etat, deposer];
}
