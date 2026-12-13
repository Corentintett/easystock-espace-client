import { useState } from "react";
import TableAlertes from "./TableAlertes.jsx";
import { alertesPrioritaires } from "./synthese.js";
import { lien } from "../routage/route.js";

const LIMITE = 8;

export default function TableauPriorites({ alertes, membreId, maintenant }) {
  const [aMoi, setAMoi] = useState(false);
  const toutes = alertesPrioritaires(alertes);
  const miennes = alertesPrioritaires(alertes, membreId);
  const affichees = (aMoi ? miennes : toutes).slice(0, LIMITE);
  return (
    <section className="carte">
      <div className="entete">
        <h2>À faire en priorité</h2>
        <div className="filtres">
          <button type="button" className={aMoi ? "bouton clair" : "bouton"} onClick={() => setAMoi(false)}>Tout ({toutes.length})</button>
          <button type="button" className={aMoi ? "bouton" : "bouton clair"} onClick={() => setAMoi(true)}>Assignées à moi ({miennes.length})</button>
        </div>
      </div>
      <TableAlertes alertes={affichees} maintenant={maintenant} />
      <a href={lien("dossiers")}>Voir les {toutes.length} alertes ouvertes</a>
    </section>
  );
}
