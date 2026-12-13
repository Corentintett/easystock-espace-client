import Pastille from "./Pastille.jsx";
import { resultat } from "./libelles.js";
import { ilYa } from "./formats.js";
import { lien } from "../routage/route.js";

export default function LigneAlerte({ alerte, maintenant }) {
  const type = resultat(alerte.type);
  const nouvelle = alerte.etape === "nouvelle";
  return (
    <tr>
      <td><Pastille ton={type.ton}>{type.libelle}</Pastille></td>
      <td><b>{alerte.vehicule.plaque}</b><br /><span className="discret">{[alerte.vehicule.modele, alerte.vehicule.client].filter(Boolean).join(" · ")}</span></td>
      <td>{ilYa(alerte.ouverte_le, maintenant)}</td>
      <td>{alerte.responsable?.nom ?? "à assigner"}</td>
      <td><a className={nouvelle ? "bouton" : "bouton clair"} href={lien("vehicule", alerte.vehicule.id)}>{nouvelle ? "Traiter" : "Ouvrir"}</a></td>
    </tr>
  );
}
