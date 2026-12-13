import EnteteVehicule from "./EnteteVehicule.jsx";
import SituationSiv from "./SituationSiv.jsx";
import HistoriqueControles from "./HistoriqueControles.jsx";
import Traitement from "./Traitement.jsx";
import Journal from "./Journal.jsx";
import { alerteCourante } from "./situation.js";

export default function FicheVehicule({ supabase, fiche, peutAgir, ouvrirFichier, recharger }) {
  const { vehicule, controles, alertes, equipe } = fiche;
  const alerte = alerteCourante(alertes);
  return (<>
    <EnteteVehicule supabase={supabase} vehicule={vehicule} alerte={alerte} peutAgir={peutAgir} />
    <div className="fiche">
      <div className="colonne-fiche"><SituationSiv vehicule={vehicule} controles={controles} onFichier={ouvrirFichier} /><HistoriqueControles controles={controles} /></div>
      <aside className="colonne-fiche">
        {alerte && peutAgir && <Traitement key={alerte.id} supabase={supabase} alerte={alerte} equipe={equipe} onFait={recharger} />}
        <Journal notes={alertes.flatMap((a) => a.notes ?? [])} />
      </aside>
    </div>
  </>);
}
