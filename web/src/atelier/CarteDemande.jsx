import Pastille from "../commun/Pastille.jsx";
import { jour } from "../commun/formats.js";
import { lien } from "../routage/route.js";
import { statut, typePreparation } from "../preparations/libelles.js";

export default function CarteDemande({ preparation: p }) {
  const quand = p.planifiee_le ? `Passage le ${jour(p.planifiee_le)}` : `Voulue le ${jour(p.souhaitee_le)}`;
  return (
    <a className="carte dossier" href={lien("atelier-preparation", p.id)}>
      <div className="filtres"><b>{p.plaque}</b><Pastille ton={statut(p.statut).ton}>{statut(p.statut).libelle}</Pastille></div>
      <span>{p.espace?.nom} · {typePreparation(p.type)}</span>
      <span className="discret">{quand} · {p.lieu}</span>
    </a>
  );
}
