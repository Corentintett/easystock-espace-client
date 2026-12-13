import { lien } from "../routage/route.js";
import { papier } from "../commun/libelles.js";

export default function TableVehicules({ vehicules }) {
  if (vehicules.length === 0) return <p className="discret">Aucun véhicule trouvé.</p>;
  return (
    <div className="tableau"><table>
      <thead><tr><th>Plaque</th><th>Modèle</th><th>Client</th><th>Agence</th><th>Carte grise</th></tr></thead>
      <tbody>{vehicules.map((v) => (
        <tr key={v.id}>
          <td><a href={lien("vehicule", v.id)}><b>{v.plaque}</b></a>{v.sorti_le && <span className="discret"> · sorti du parc</span>}</td>
          <td>{v.modele ?? "—"}</td><td>{v.client ?? "—"}</td><td>{v.agence ?? "—"}</td>
          <td>{papier(v.carte_grise_etat).libelle}</td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}
