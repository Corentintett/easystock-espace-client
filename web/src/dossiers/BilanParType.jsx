export default function BilanParType({ bilan }) {
  return (
    <section className="carte">
      <h2>Ce que la veille a trouvé sur votre parc</h2>
      <div className="tableau"><table>
        <thead><tr><th>Résultat</th><th>Ouverts</th><th>Levés ce mois</th><th>Délai moyen</th><th>Que faire</th></tr></thead>
        <tbody>{bilan.map((b) => (
          <tr key={b.type}><td>{b.libelle}</td><td>{b.ouverts}</td><td>{b.leveesMois}</td><td>{b.delaiMoyen}</td><td>{b.conseil}</td></tr>
        ))}</tbody>
      </table></div>
    </section>
  );
}
