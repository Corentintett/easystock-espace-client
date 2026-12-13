import { pluriel } from "../commun/formats.js";

export default function AvancementDepot({ etat }) {
  if (etat.statut === "rattachement") return <p role="status" className="discret">Rattachement des fichiers à vos véhicules…</p>;
  if (etat.statut === "envoi") return (
    <div role="status"><div className="ligne"><span>Envoi des cartes grises</span><b>{etat.fait} / {etat.total}</b></div>
      <progress max={etat.total} value={etat.fait} aria-label="Envoi des cartes grises" /></div>);
  if (etat.statut === "erreur") return <p role="alert" className="carte erreur">{etat.erreur.message}</p>;
  if (etat.statut !== "fini") return null;
  const problemes = [...etat.refuses, ...etat.echecs];
  return (<div role="status" className={problemes.length ? "carte erreur" : "carte succes"}>
    <b>{pluriel(etat.deposes, "carte grise", "cartes grises")} déposée(s), lue(s) au prochain passage</b>
    {problemes.slice(0, 8).map((p) => <span key={p.nom}>{p.nom} : {p.raison}</span>)}
    {problemes.length > 8 && <span>… et {problemes.length - 8} autres</span>}
  </div>);
}
