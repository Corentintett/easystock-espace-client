import { lien } from "../routage/route.js";
import { papier } from "../commun/libelles.js";
import { libelleProchain } from "./periodes.js";

export default function TableAVenir({ vehicules }) {
  if (vehicules.length === 0) return <p className="discret">Aucun véhicule à contrôler. Importez votre flotte pour commencer.</p>;
  return (
    <div className="tableau"><table>
      <thead><tr><th>Plaque</th><th>Client</th><th>Prochain contrôle</th><th>Carte grise</th></tr></thead>
      <tbody>{vehicules.map((v) => (
        <tr key={v.id}>
          <td><a href={lien("vehicule", v.id)}><b>{v.plaque}</b></a></td>
          <td>{v.client ?? "—"}</td>
          <td>{libelleProchain(v.prochain_controle_le)}</td>
          <td>{papier(v.carte_grise_etat).libelle}</td>
        </tr>
      ))}</tbody>
    </table></div>
  );
}
