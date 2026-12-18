import Pastille from "../commun/Pastille.jsx";
import { jour } from "../commun/formats.js";
import { lien } from "../routage/route.js";
import { statut, typePreparation } from "./libelles.js";

export default function TablePreparations({ preparations }) {
  if (preparations.length === 0) return <p className="carte discret">Aucune demande pour l'instant.</p>;
  return (
    <section className="carte"><div className="tableau"><table>
      <thead><tr><th>Véhicule</th><th>Type</th><th>Date voulue</th><th>Lieu</th><th>Statut</th></tr></thead>
      <tbody>{preparations.map((p) => (
        <tr key={p.id}>
          <td><a href={lien("preparation", p.id)}>{p.plaque}</a></td>
          <td>{typePreparation(p.type)}</td>
          <td>{jour(p.souhaitee_le)}</td>
          <td>{p.lieu}</td>
          <td><Pastille ton={statut(p.statut).ton}>{statut(p.statut).libelle}</Pastille></td>
        </tr>
      ))}</tbody>
    </table></div></section>
  );
}
