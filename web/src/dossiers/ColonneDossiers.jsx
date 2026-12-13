import Pastille from "../commun/Pastille.jsx";
import { resultat } from "../commun/libelles.js";
import { lien } from "../routage/route.js";
import { detailCarte } from "./regrouper.js";

export default function ColonneDossiers({ colonne, maintenant }) {
  return (
    <div className="carte colonne">
      <h2>{colonne.libelle} <span className="discret">{colonne.alertes.length}</span></h2>
      {colonne.alertes.length === 0 && <p className="discret">Aucun dossier</p>}
      {colonne.alertes.map((a) => (
        <a key={a.id} href={lien("vehicule", a.vehicule.id)} className="carte dossier">
          <Pastille ton={a.etape === "levee" ? "vert" : resultat(a.type).ton}>{a.etape === "levee" ? "Levée confirmée" : resultat(a.type).libelle}</Pastille>
          <b>{a.vehicule.plaque}</b>
          <span className="discret">{detailCarte(a, maintenant)}</span>
        </a>
      ))}
    </div>
  );
}
