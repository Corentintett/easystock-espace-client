import useChargement from "../donnees/useChargement.js";
import { lireDocuments } from "../donnees/documents.api.js";
import useLienFichier from "../commun/useLienFichier.js";
import Etat from "../commun/Etat.jsx";
import { peutVoirDocuments } from "./documents.js";
import TableDocuments from "./TableDocuments.jsx";

export default function Documents({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const etat = useChargement(() => lireDocuments(supabase, espaceId), [supabase, espaceId]);
  const { ouvrirFichier, erreur } = useLienFichier(supabase);
  if (!peutVoirDocuments(membre)) return <p role="alert" className="carte erreur">Les documents sont réservés aux admins de tout l'espace.</p>;
  return (<>
    <header><div className="surtitre">Vos documents EasyStock</div><h1>Documents</h1></header>
    {erreur && <p role="alert" className="carte erreur">{erreur.message}</p>}
    <Etat etat={etat}>{(documents) => (<section className="carte">
      <div className="entete"><h2>Documents ({documents.length})</h2></div>
      <p className="discret">Contrat, avenants, PV de remise de clés… déposés par EasyStock.</p>
      <TableDocuments documents={documents} onTelecharger={(chemin) => ouvrirFichier("documents", chemin)} />
    </section>)}</Etat>
  </>);
}
