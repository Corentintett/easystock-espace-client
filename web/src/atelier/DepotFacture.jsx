import useDepotFacture from "./useDepotFacture.js";
import ChampsFacture from "./ChampsFacture.jsx";
import ChoixPreparations from "./ChoixPreparations.jsx";

export default function DepotFacture({ supabase, espaces, onDepose }) {
  const d = useDepotFacture(supabase, onDepose);
  return (
    <form className="carte" onSubmit={(e) => { e.preventDefault(); d.deposer(); }}>
      <h2>Déposer une facture</h2>
      <p className="discret">Elle apparaît dans l'espace du client, pour ses admins. Aucun mail n'est envoyé.</p>
      <ChampsFacture espaces={espaces} saisie={d.saisie} changer={d.changer} choisirFichier={d.choisirFichier} />
      <ChoixPreparations supabase={supabase} espaceId={d.saisie.espaceId} choisies={d.saisie.preparations} basculer={d.basculer} />
      <div><button className="bouton" type="submit" disabled={!d.complete || d.etat.statut === "enCours"}>Déposer la facture</button></div>
      {d.etat.statut === "fait" && <p role="status" className="carte succes">Facture déposée.</p>}
      {d.etat.statut === "erreur" && <p role="alert" className="carte erreur">{d.etat.erreur.message}</p>}
    </form>
  );
}
