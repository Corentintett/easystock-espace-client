import useChargement from "../donnees/useChargement.js";
import { lireEquipe, lireVehicule } from "../donnees/lecture.api.js";
import useLienFichier from "../commun/useLienFichier.js";
import Etat from "../commun/Etat.jsx";
import { lien } from "../routage/route.js";
import FicheVehicule from "./FicheVehicule.jsx";
import FicheSansSiv from "./FicheSansSiv.jsx";
import { aLeControleSiv } from "../offre/index.js";

async function chargerFiche(supabase, espaceId, id) {
  const [fiche, equipe] = await Promise.all([lireVehicule(supabase, id), lireEquipe(supabase, espaceId)]);
  return { ...fiche, equipe };
}

export default function Vehicule({ contexte, id }) {
  const { supabase, espaceId, membre } = contexte;
  const etat = useChargement(() => chargerFiche(supabase, espaceId, id), [supabase, espaceId, id]);
  const { ouvrirFichier, erreur } = useLienFichier(supabase);
  const avecSiv = aLeControleSiv(membre.espace);
  return (<>
    {avecSiv ? <a href={lien("dossiers")}>Retour aux dossiers</a> : <a href={lien("vehicules")}>Retour aux véhicules</a>}
    {erreur && <p role="alert" className="carte erreur">{erreur.message}</p>}
    <Etat etat={etat}>{(fiche) => (avecSiv
      ? <FicheVehicule supabase={supabase} fiche={fiche} peutAgir={membre.role !== "lecture"} ouvrirFichier={ouvrirFichier} recharger={etat.recharger} />
      : <FicheSansSiv vehicule={fiche.vehicule} />)}</Etat>
  </>);
}
