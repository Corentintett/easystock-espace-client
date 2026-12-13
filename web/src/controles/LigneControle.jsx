import Pastille from "../commun/Pastille.jsx";
import { resultat } from "../commun/libelles.js";
import { dateCourte, heure } from "../commun/formats.js";
import { lien } from "../routage/route.js";
import { libelleProchain } from "./periodes.js";

export default function LigneControle({ controle, onCertificat }) {
  const r = resultat(controle.resultat);
  return (
    <tr>
      <td><a href={lien("vehicule", controle.vehicule.id)}><b>{controle.vehicule.plaque}</b></a></td>
      <td>{dateCourte(controle.controle_le)} · {heure(controle.controle_le)}</td>
      <td><Pastille ton={r.ton}>{r.libelle}</Pastille></td>
      <td>{controle.titulaire ?? (controle.resultat === "sans_reponse" ? "dossier introuvable" : "—")}</td>
      <td>{libelleProchain(controle.vehicule.prochain_controle_le)}</td>
      <td>{controle.certificat_chemin
        ? <button type="button" className="lien" onClick={() => onCertificat(controle.certificat_chemin)}>PDF</button> : "—"}</td>
    </tr>
  );
}
