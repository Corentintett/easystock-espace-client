import { useState } from "react";
import useAction from "../commun/useAction.js";
import { demanderPreparation, trouverVehicule } from "../donnees/preparations.api.js";
import { dateDuJour } from "../commun/formats.js";

// Une reprise (après un passage pour rien) garde le véhicule, le type et le lieu.
export function saisieVide(reprise) {
  return { plaque: reprise?.plaque ?? "", type: reprise?.type ?? "preparation_complete",
    souhaiteeLe: dateDuJour(), lieu: reprise?.lieu ?? "", commentaire: "" };
}

async function envoyer(supabase, espaceId, saisie, reprise) {
  const vehicule = reprise ? { id: reprise.vehiculeId, plaque: reprise.plaque } : await trouverVehicule(supabase, espaceId, saisie.plaque);
  const id = await demanderPreparation(supabase, { ...saisie, vehiculeId: vehicule.id, reprendId: reprise?.reprendId });
  return { id, plaque: vehicule.plaque };
}

export default function useDemande(supabase, espaceId, reprise, onDemande) {
  const [saisie, setSaisie] = useState(() => saisieVide(reprise));
  const [etat, lancer] = useAction(() => envoyer(supabase, espaceId, saisie, reprise),
    (resultat) => { setSaisie(saisieVide(reprise)); onDemande(resultat); });
  const changer = (cle) => (e) => setSaisie({ ...saisie, [cle]: e.target.value });
  const complete = Boolean(saisie.plaque.trim() && saisie.lieu.trim() && saisie.souhaiteeLe);
  return { saisie, changer, etat, envoyer: lancer, complete };
}
