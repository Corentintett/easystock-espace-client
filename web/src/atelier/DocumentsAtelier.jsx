import useChargement from "../donnees/useChargement.js";
import { lireEspaces } from "../donnees/factures.api.js";
import { lireTousDocuments } from "../donnees/documents.api.js";
import useLienFichier from "../commun/useLienFichier.js";
import Etat from "../commun/Etat.jsx";
import TableDocuments from "../documents/TableDocuments.jsx";
import DepotDocument from "./DepotDocument.jsx";

async function charger(supabase) {
  const [espaces, documents] = await Promise.all([lireEspaces(supabase), lireTousDocuments(supabase)]);
  return { espaces, documents };
}

export default function DocumentsAtelier({ supabase }) {
  const etat = useChargement(() => charger(supabase), [supabase]);
  const { ouvrirFichier, erreur } = useLienFichier(supabase);
  return (<>
    <header><div className="surtitre">Atelier EasyStock</div><h1>Documents des clients</h1></header>
    {erreur && <p role="alert" className="carte erreur">{erreur.message}</p>}
    <Etat etat={etat}>{({ espaces, documents }) => (<>
      <DepotDocument supabase={supabase} espaces={espaces} onDepose={etat.recharger} />
      <section className="carte"><div className="entete"><h2>Tous les documents ({documents.length})</h2></div>
        <TableDocuments documents={documents} onTelecharger={(chemin) => ouvrirFichier("documents", chemin)} avecEspace />
      </section>
    </>)}</Etat>
  </>);
}
