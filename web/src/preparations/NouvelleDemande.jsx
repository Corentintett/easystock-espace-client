import useDemande from "./useDemande.js";
import ChampsDemande from "./ChampsDemande.jsx";
import { lien } from "../routage/route.js";

export default function NouvelleDemande({ supabase, espaceId, reprise, onDemande }) {
  const d = useDemande(supabase, espaceId, reprise, onDemande);
  return (
    <form className="carte" onSubmit={(e) => { e.preventDefault(); d.envoyer(); }}>
      <h2>{reprise ? "Redemander la préparation" : "Demander une préparation"}</h2>
      <p className="discret">Indiquez où et quand le véhicule et sa clé seront disponibles. EasyStock ne vérifie pas leur présence à l'avance.</p>
      <ChampsDemande saisie={d.saisie} changer={d.changer} plaqueFixe={Boolean(reprise)} />
      <div><button className="bouton" type="submit" disabled={!d.complete || d.etat.statut === "enCours"}>Envoyer la demande</button></div>
      {d.etat.statut === "fait" && <p role="status" className="carte succes">Demande envoyée pour {d.etat.resultat.plaque}. <a href={lien("preparation", d.etat.resultat.id)}>Suivre la demande</a></p>}
      {d.etat.statut === "erreur" && <p role="alert" className="carte erreur">{d.etat.erreur.message}</p>}
    </form>
  );
}
