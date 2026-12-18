import Pastille from "../commun/Pastille.jsx";
import { jour } from "../commun/formats.js";
import { statut, typePreparation } from "../preparations/libelles.js";

export default function EnteteFicheAtelier({ preparation: p }) {
  return (
    <header className="colonne-fiche">
      <div className="surtitre">{p.espace?.nom} · {typePreparation(p.type)}</div>
      <div className="filtres"><h1>{p.plaque}</h1><Pastille ton={statut(p.statut).ton}>{statut(p.statut).libelle}</Pastille></div>
      <p className="sous-titre">{[p.modele, p.lieu].filter(Boolean).join(" · ")}</p>
      <p className="discret">Voulue le {jour(p.souhaitee_le)}{p.planifiee_le && ` · passage prévu le ${jour(p.planifiee_le)}`}</p>
      {p.commentaire && <p className="carte">« {p.commentaire} »</p>}
    </header>
  );
}
