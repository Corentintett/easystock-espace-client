import useChargement from "../donnees/useChargement.js";
import { lirePreparation } from "../donnees/preparations.api.js";
import Etat from "../commun/Etat.jsx";
import { lien } from "../routage/route.js";
import RapportPreparation from "./RapportPreparation.jsx";

export default function Preparation({ contexte, id }) {
  const { supabase } = contexte;
  const etat = useChargement(() => lirePreparation(supabase, id), [supabase, id]);
  return (<>
    <a href={lien("preparations")}>Retour aux préparations</a>
    <Etat etat={etat}>{(fiche) => <RapportPreparation contexte={contexte} fiche={fiche} recharger={etat.recharger} />}</Etat>
  </>);
}
