import { useState } from "react";
import useAction from "../commun/useAction.js";
import { traiterAlerte } from "../donnees/actions.api.js";
import ChoixResponsable from "./ChoixResponsable.jsx";
import { etape, ORDRE_ETAPES } from "../commun/libelles.js";

export default function Traitement({ supabase, alerte, equipe, onFait }) {
  const [saisie, setSaisie] = useState({ responsableId: alerte.responsable?.id ?? "", etape: alerte.etape, note: "" });
  const [etat, enregistrer] = useAction(() => traiterAlerte(supabase, { alerteId: alerte.id, ...saisie }), onFait);
  const changer = (cle) => (e) => setSaisie({ ...saisie, [cle]: e.target.value });
  return (
    <form className="carte" onSubmit={(e) => { e.preventDefault(); enregistrer(); }}>
      <h2>Traitement</h2>
      <ChoixResponsable valeur={saisie.responsableId} equipe={equipe} onChange={changer("responsableId")} />
      <label>Étape
        <select value={saisie.etape} onChange={changer("etape")}>
          {ORDRE_ETAPES.map((code) => <option key={code} value={code}>{etape(code).singulier}</option>)}
        </select></label>
      <label>Ajouter une note
        <textarea rows="3" placeholder="Ex. : client appelé, véhicule revendu sans accord" value={saisie.note} onChange={changer("note")} /></label>
      <button className="bouton" type="submit" disabled={etat.statut === "enCours"}>Enregistrer</button>
      {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
    </form>
  );
}
