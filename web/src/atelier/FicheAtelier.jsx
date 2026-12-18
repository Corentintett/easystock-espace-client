import useChargement from "../donnees/useChargement.js";
import { lirePreparation } from "../donnees/preparations.api.js";
import Etat from "../commun/Etat.jsx";
import { lien } from "../routage/route.js";
import TraitementAtelier from "./TraitementAtelier.jsx";

export default function FicheAtelier({ supabase, id }) {
  const etat = useChargement(() => lirePreparation(supabase, id), [supabase, id]);
  return (<>
    <a href={lien("atelier")}>Retour aux demandes</a>
    <Etat etat={etat}>{(fiche) => <TraitementAtelier supabase={supabase} fiche={fiche} recharger={etat.recharger} />}</Etat>
  </>);
}
