import useChargement from "../donnees/useChargement.js";
import { lireFactures } from "../donnees/factures.api.js";
import useLienFichier from "../commun/useLienFichier.js";
import Etat from "../commun/Etat.jsx";
import { euros } from "../commun/formats.js";
import { peutVoirFactures, totalAPayer } from "./factures.js";
import TableFactures from "./TableFactures.jsx";
import CoordonneesVirement from "./CoordonneesVirement.jsx";

export default function Factures({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const etat = useChargement(() => lireFactures(supabase, espaceId), [supabase, espaceId]);
  const { ouvrirFichier, erreur } = useLienFichier(supabase);
  if (!peutVoirFactures(membre)) return <p role="alert" className="carte erreur">Les factures sont réservées aux admins de tout l'espace.</p>;
  return (<>
    <header><div className="surtitre">Facturation EasyStock</div><h1>Vos factures</h1></header>
    {erreur && <p role="alert" className="carte erreur">{erreur.message}</p>}
    <Etat etat={etat}>{(factures) => (<>
      <section className="carte">
        <div className="entete"><h2>Factures ({factures.length})</h2><b>Reste à payer : {euros(totalAPayer(factures))} TTC</b></div>
        <TableFactures factures={factures} onTelecharger={(chemin) => ouvrirFichier("factures", chemin)} />
      </section>
      <CoordonneesVirement />
    </>)}</Etat>
  </>);
}
