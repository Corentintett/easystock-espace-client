import { useState } from "react";
import useAction from "../commun/useAction.js";
import { commencerPreparation, planifierPreparation } from "../donnees/atelier.api.js";
import { dateDuJour } from "../commun/formats.js";

export default function Planification({ supabase, preparation: p, recharger }) {
  const [le, setLe] = useState(p.planifiee_le ?? p.souhaitee_le);
  const [etatPlan, planifier] = useAction(() => planifierPreparation(supabase, p.id, le), recharger);
  const [etatDebut, commencer] = useAction(() => commencerPreparation(supabase, p.id), recharger);
  const erreur = etatPlan.erreur ?? etatDebut.erreur;
  return (
    <section className="carte">
      {p.statut === "planifiee" && <button className="bouton large" type="button" disabled={etatDebut.statut === "enCours"} onClick={() => commencer()}>Commencer la préparation</button>}
      <div className="filtres">
        <label>Date de passage<input type="date" value={le} min={dateDuJour()} onChange={(e) => setLe(e.target.value)} /></label>
        <button className="bouton clair" type="button" disabled={!le || etatPlan.statut === "enCours"} onClick={() => planifier()}>
          {p.statut === "planifiee" ? "Replanifier" : "Planifier"}</button>
      </div>
      {erreur && <p role="alert" className="carte erreur">{erreur.message}</p>}
    </section>
  );
}
