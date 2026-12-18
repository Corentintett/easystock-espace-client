import { useState } from "react";
import useAction from "../commun/useAction.js";
import { constaterAbsence } from "../donnees/atelier.api.js";
import { MOTIFS, motifAbsence } from "../preparations/libelles.js";
import CasePhoto from "./CasePhoto.jsx";

// Véhicule absent ou clé indisponible : une issue à part du refus, prouvée par
// une photo de l'emplacement et l'heure du serveur. Elle n'est pas facturée.
export default function ConstatAbsence({ supabase, preparation, photos, recharger }) {
  const [saisie, setSaisie] = useState({ motif: MOTIFS[0], note: "" });
  const [etat, constater] = useAction(() => constaterAbsence(supabase, preparation.id, saisie), recharger);
  const emplacement = photos.filter((p) => p.vue === "emplacement").at(-1);
  return (
    <details className="carte">
      <summary><b>Véhicule ou clé indisponible ?</b></summary>
      <label>Motif<select value={saisie.motif} onChange={(e) => setSaisie({ ...saisie, motif: e.target.value })}>
        {MOTIFS.map((m) => <option key={m} value={m}>{motifAbsence(m)}</option>)}</select></label>
      <CasePhoto supabase={supabase} preparation={preparation} vue="emplacement" photo={emplacement} onDepose={recharger} />
      <label>Note pour le client<textarea rows="2" value={saisie.note} onChange={(e) => setSaisie({ ...saisie, note: e.target.value })} placeholder="Ex. : place B12 vide à 9 h 40" /></label>
      <button className="bouton clair large" type="button" disabled={!emplacement || etat.statut === "enCours"} onClick={() => constater()}>
        Clore : non réalisée</button>
      {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
    </details>
  );
}
