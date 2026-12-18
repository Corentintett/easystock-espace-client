import { useState } from "react";
import useAction from "../commun/useAction.js";
import { refuserPreparation } from "../donnees/atelier.api.js";

export default function Refus({ supabase, preparation, recharger }) {
  const [motif, setMotif] = useState("");
  const [etat, refuser] = useAction(() => refuserPreparation(supabase, preparation.id, motif), recharger);
  return (
    <details className="carte">
      <summary><b>Refuser la demande</b></summary>
      <label>Motif, lu par le client<input value={motif} onChange={(e) => setMotif(e.target.value)} placeholder="Ex. : hors des créneaux du site" /></label>
      <button className="bouton clair" type="button" disabled={!motif.trim() || etat.statut === "enCours"} onClick={() => refuser()}>Refuser</button>
      {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
    </details>
  );
}
