import LigneDocument from "./LigneDocument.jsx";

export default function TableDocuments({ documents, onTelecharger, avecEspace = false }) {
  if (documents.length === 0) return <p className="discret">Aucun document pour l'instant.</p>;
  return (<div className="tableau"><table>
    <thead><tr>{avecEspace && <th>Client</th>}<th>Type</th><th>Titre</th><th>Date</th><th><span className="sr">PDF</span></th></tr></thead>
    <tbody>{documents.map((d) => <LigneDocument key={d.id} document={d} onTelecharger={onTelecharger} avecEspace={avecEspace} />)}</tbody>
  </table></div>);
}
