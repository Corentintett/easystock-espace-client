import useAction from "../commun/useAction.js";
import { terminerPreparation } from "../donnees/atelier.api.js";
import { vue } from "../preparations/libelles.js";

export default function Validation({ supabase, preparationId, manquantes, onFait }) {
  const [etat, valider] = useAction(() => terminerPreparation(supabase, preparationId), onFait);
  return (
    <div className="colonne-fiche">
      {manquantes.length > 0 && <p className="discret">Il manque : {manquantes.map(vue).join(", ")}.</p>}
      <button className="bouton large" type="button" disabled={manquantes.length > 0 || etat.statut === "enCours"} onClick={() => valider()}>
        Valider la préparation</button>
      {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
    </div>
  );
}
