import useChargement from "../donnees/useChargement.js";
import { lireEspaces, lireToutesFactures } from "../donnees/factures.api.js";
import Etat from "../commun/Etat.jsx";
import { euros } from "../commun/formats.js";
import { totalAPayer } from "../factures/factures.js";
import DepotFacture from "./DepotFacture.jsx";
import LigneFactureAtelier from "./LigneFactureAtelier.jsx";

async function charger(supabase) {
  const [espaces, factures] = await Promise.all([lireEspaces(supabase), lireToutesFactures(supabase)]);
  return { espaces, factures };
}

export default function FacturesAtelier({ supabase }) {
  const etat = useChargement(() => charger(supabase), [supabase]);
  return (<>
    <header><div className="surtitre">Atelier EasyStock</div><h1>Factures</h1></header>
    <Etat etat={etat}>{({ espaces, factures }) => (<>
      <DepotFacture supabase={supabase} espaces={espaces} onDepose={etat.recharger} />
      <section className="carte"><div className="entete"><h2>Toutes les factures ({factures.length})</h2><b>À encaisser : {euros(totalAPayer(factures))} TTC</b></div>
        <div className="tableau"><table>
          <thead><tr><th>N°</th><th>Date</th><th>TTC</th><th>Statut</th><th><span className="sr">Paiement</span></th></tr></thead>
          <tbody>{factures.map((f) => <LigneFactureAtelier key={f.id} supabase={supabase} facture={f} onPayee={etat.recharger} />)}</tbody>
        </table></div></section>
    </>)}</Etat>
  </>);
}
