import EnteteRapport from "./EnteteRapport.jsx";
import IssuePreparation from "./IssuePreparation.jsx";
import GrillePhotos from "./GrillePhotos.jsx";
import Frise from "./Frise.jsx";
import FacturesLiees from "./FacturesLiees.jsx";
import NouvelleDemande from "./NouvelleDemande.jsx";
import { peutAnnuler } from "./preparation.js";
import { lien } from "../routage/route.js";

const repriseDe = (p) => ({ vehiculeId: p.vehicule_id, plaque: p.plaque, type: p.type, lieu: p.lieu, reprendId: p.id });
const ouvrir = ({ id }) => { window.location.hash = lien("preparation", id); };

export default function RapportPreparation({ contexte, fiche, recharger }) {
  const { supabase, espaceId, membre } = contexte;
  const { preparation: p, photos, factures } = fiche;
  const peutRedemander = p.statut === "non_realisee" && membre.role !== "lecture";
  return (<>
    <EnteteRapport supabase={supabase} preparation={p} peutAnnuler={peutAnnuler(p, membre.role)} onAnnule={recharger} />
    <div className="fiche">
      <div className="colonne-fiche"><IssuePreparation preparation={p} photos={photos} /><GrillePhotos supabase={supabase} photos={photos} /></div>
      <aside className="colonne-fiche">
        <Frise preparation={p} />
        <FacturesLiees factures={factures} />
        {peutRedemander && <NouvelleDemande supabase={supabase} espaceId={espaceId} reprise={repriseDe(p)} onDemande={ouvrir} />}
      </aside>
    </div>
  </>);
}
