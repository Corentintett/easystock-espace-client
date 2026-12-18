import Pastille from "../commun/Pastille.jsx";
import { ORDRE_STATUTS, statut } from "./libelles.js";
import { compterParStatut } from "./preparation.js";

// Un compte par statut présent ; les passages pour rien comptent à part.
export default function ResumeStatuts({ preparations }) {
  const compte = compterParStatut(preparations);
  const presents = ORDRE_STATUTS.filter((s) => compte[s] > 0);
  if (presents.length === 0) return null;
  return (
    <section aria-label="Demandes par statut" className="filtres">
      {presents.map((s) => <Pastille key={s} ton={statut(s).ton}>{statut(s).libelle} : {compte[s]}</Pastille>)}
    </section>
  );
}
