import Pastille from "../commun/Pastille.jsx";
import { lien } from "../routage/route.js";
import { statutFacture } from "../factures/factures.js";

// Visible des seuls admins de tout l'espace : la base ne rend rien aux autres.
export default function FacturesLiees({ factures }) {
  if (factures.length === 0) return null;
  return (
    <section className="carte"><h2>Facturation</h2>
      {factures.map((f) => (
        <div key={f.id} className="ligne"><a href={lien("factures")}>Facture {f.numero}</a>
          <Pastille ton={statutFacture(f.statut).ton}>{statutFacture(f.statut).libelle}</Pastille></div>
      ))}
    </section>
  );
}
