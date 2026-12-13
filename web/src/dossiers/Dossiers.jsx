import useChargement from "../donnees/useChargement.js";
import { lireAlertes } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import ColonneDossiers from "./ColonneDossiers.jsx";
import BilanParType from "./BilanParType.jsx";
import { bilanParType, colonnesParEtape } from "./regrouper.js";

export default function Dossiers({ contexte, maintenant }) {
  const { supabase, espaceId } = contexte;
  const etat = useChargement(() => lireAlertes(supabase, espaceId), [supabase, espaceId]);
  return (<>
    <header className="entete"><div>
      <div className="surtitre">Résultats et dossiers</div>
      <h1>Chaque alerte suivie jusqu'à sa levée</h1>
      <p className="sous-titre">Une alerte reste ouverte tant que le SIV ne la confirme pas levée.</p>
    </div></header>
    <Etat etat={etat}>{(alertes) => (<>
      <section aria-label="Dossiers par étape" className="grille">
        {colonnesParEtape(alertes, maintenant).map((c) => <ColonneDossiers key={c.etape} colonne={c} maintenant={maintenant} />)}
      </section>
      <BilanParType bilan={bilanParType(alertes, maintenant)} />
    </>)}</Etat>
  </>);
}
