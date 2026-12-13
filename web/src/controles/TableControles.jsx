import LigneControle from "./LigneControle.jsx";

export default function TableControles({ controles, onCertificat }) {
  if (controles.length === 0) return <p className="discret">Aucun contrôle pour ces filtres.</p>;
  return (
    <div className="tableau"><table>
      <thead><tr><th>Plaque</th><th>Contrôlé le</th><th>Résultat</th><th>Titulaire au SIV</th><th>Prochain</th><th>Certificat</th></tr></thead>
      <tbody>{controles.map((c) => <LigneControle key={c.id} controle={c} onCertificat={onCertificat} />)}</tbody>
    </table></div>
  );
}
