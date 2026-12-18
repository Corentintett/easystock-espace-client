import useChargement from "../donnees/useChargement.js";
import { lirePreparations } from "../donnees/preparations.api.js";
import Etat from "../commun/Etat.jsx";
import NouvelleDemande from "./NouvelleDemande.jsx";
import ResumeStatuts from "./ResumeStatuts.jsx";
import TablePreparations from "./TablePreparations.jsx";

export default function Preparations({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const etat = useChargement(() => lirePreparations(supabase, espaceId), [supabase, espaceId]);
  return (<>
    <header><div className="surtitre">Préparation de véhicules</div><h1>Vos demandes de préparation</h1>
      <p className="sous-titre">EasyStock prépare le véhicule à la date et au lieu que vous indiquez, puis vous rend un rapport photo horodaté.</p></header>
    {membre.role !== "lecture" && <NouvelleDemande supabase={supabase} espaceId={espaceId} onDemande={etat.recharger} />}
    <Etat etat={etat}>{(preparations) => (<>
      <ResumeStatuts preparations={preparations} />
      <TablePreparations preparations={preparations} />
    </>)}</Etat>
  </>);
}
