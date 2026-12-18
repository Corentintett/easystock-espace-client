import Pastille from "../commun/Pastille.jsx";
import useAction from "../commun/useAction.js";
import { annulerPreparation } from "../donnees/preparations.api.js";
import { jour } from "../commun/formats.js";
import { statut, typePreparation } from "./libelles.js";

export default function EnteteRapport({ supabase, preparation: p, peutAnnuler, onAnnule }) {
  const [etat, annuler] = useAction(() => annulerPreparation(supabase, p.id), onAnnule);
  return (
    <header className="entete">
      <div>
        <div className="surtitre">{typePreparation(p.type)}</div>
        <div className="filtres"><h1>{p.plaque}</h1><Pastille ton={statut(p.statut).ton}>{statut(p.statut).libelle}</Pastille></div>
        <p className="sous-titre">{[p.modele, p.lieu, `voulue le ${jour(p.souhaitee_le)}`].filter(Boolean).join(" · ")}</p>
        {p.commentaire && <p className="discret">« {p.commentaire} »</p>}
      </div>
      {peutAnnuler && (<div className="colonne-fiche">
        <button className="bouton clair" type="button" disabled={etat.statut === "enCours"} onClick={() => annuler()}>Annuler la demande</button>
        {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
      </div>)}
    </header>
  );
}
