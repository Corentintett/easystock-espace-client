import Pastille from "../commun/Pastille.jsx";
import { resultat } from "../commun/libelles.js";
import { dateCourte } from "../commun/formats.js";

export default function HistoriqueControles({ controles }) {
  return (
    <section className="carte">
      <h2>Historique des contrôles</h2>
      {controles.length === 0 && <p className="discret">Aucun contrôle pour l'instant.</p>}
      <ol className="historique">
        {controles.map((c) => (
          <li key={c.id} className="ligne"><span>{dateCourte(c.controle_le)}</span><Pastille ton={resultat(c.resultat).ton}>{resultat(c.resultat).libelle}</Pastille></li>
        ))}
      </ol>
    </section>
  );
}
