import useDepotDocument from "./useDepotDocument.js";
import ChampsDocument from "./ChampsDocument.jsx";

export default function DepotDocument({ supabase, espaces, onDepose }) {
  const d = useDepotDocument(supabase, onDepose);
  return (
    <form className="carte" onSubmit={(e) => { e.preventDefault(); d.deposer(); }}>
      <h2>Déposer un document</h2>
      <p className="discret">Il apparaît dans l'espace du client, pour ses admins. Aucun mail n'est envoyé. Un document déposé reste : pour corriger, déposez-en un nouveau.</p>
      <ChampsDocument espaces={espaces} saisie={d.saisie} changer={d.changer} choisirFichier={d.choisirFichier} />
      <div><button className="bouton" type="submit" disabled={!d.complet || d.etat.statut === "enCours"}>Déposer le document</button></div>
      {d.etat.statut === "fait" && <p role="status" className="carte succes">Document déposé.</p>}
      {d.etat.statut === "erreur" && <p role="alert" className="carte erreur">{d.etat.erreur.message}</p>}
    </form>
  );
}
