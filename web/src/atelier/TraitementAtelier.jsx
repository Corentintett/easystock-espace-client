import EnteteFicheAtelier from "./EnteteFicheAtelier.jsx";
import Planification from "./Planification.jsx";
import Refus from "./Refus.jsx";
import PrisePhotos from "./PrisePhotos.jsx";
import ConstatAbsence from "./ConstatAbsence.jsx";
import IssuePreparation from "../preparations/IssuePreparation.jsx";
import GrillePhotos from "../preparations/GrillePhotos.jsx";

// Ce que l'opérateur peut faire, selon le statut ; une préparation close se relit.
const ACTIONS = {
  demandee: { planifier: Planification, refuser: Refus },
  planifiee: { planifier: Planification, absence: ConstatAbsence, refuser: Refus },
  en_cours: { photos: PrisePhotos, absence: ConstatAbsence },
};

export default function TraitementAtelier({ supabase, fiche, recharger }) {
  const { preparation, photos } = fiche;
  const actions = ACTIONS[preparation.statut];
  return (<>
    <EnteteFicheAtelier preparation={preparation} />
    {actions
      ? Object.entries(actions).map(([cle, Action]) => <Action key={cle} supabase={supabase} preparation={preparation} photos={photos} recharger={recharger} />)
      : (<><IssuePreparation preparation={preparation} photos={photos} /><GrillePhotos supabase={supabase} photos={photos} /></>)}
  </>);
}
