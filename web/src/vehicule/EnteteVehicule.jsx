import Pastille from "../commun/Pastille.jsx";
import useAction from "../commun/useAction.js";
import { demanderControle } from "../donnees/actions.api.js";
import { resultat } from "../commun/libelles.js";
import { descriptionVehicule } from "./situation.js";

export default function EnteteVehicule({ supabase, vehicule, alerte, peutAgir }) {
  const [etat, reverifier] = useAction(() => demanderControle(supabase, vehicule.id));
  return (
    <header className="entete">
      <div>
        <div className="filtres"><h1>{vehicule.plaque}</h1>
          {alerte && <Pastille ton={resultat(alerte.type).ton}>{resultat(alerte.type).libelle}</Pastille>}</div>
        <p className="sous-titre">{descriptionVehicule(vehicule)}</p>
      </div>
      {peutAgir && (
        <div className="colonne-fiche">
          <button className="bouton clair" type="button" disabled={etat.statut !== "repos" && etat.statut !== "erreur"} onClick={() => reverifier()}>
            {etat.statut === "fait" ? "Contrôle demandé pour cette nuit" : "Revérifier au SIV"}</button>
          {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
        </div>
      )}
    </header>
  );
}
