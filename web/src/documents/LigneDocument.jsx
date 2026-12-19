import { jour } from "../commun/formats.js";
import { typeDocument } from "./documents.js";

export default function LigneDocument({ document: d, onTelecharger, avecEspace = false }) {
  return (
    <tr>
      {avecEspace && <td>{d.espace?.nom}</td>}
      <td>{typeDocument(d.type)}</td>
      <td><b>{d.titre}</b></td>
      <td>{jour(d.date_document)}</td>
      <td><button className="bouton clair" type="button" onClick={() => onTelecharger(d.chemin)}>Télécharger le PDF</button></td>
    </tr>
  );
}
