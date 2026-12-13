import LigneAlerte from "../commun/LigneAlerte.jsx";

export default function TableAlertes({ alertes, maintenant }) {
  if (alertes.length === 0) return <p className="discret">Aucune alerte ouverte. Le prochain passage au SIV a lieu cette nuit.</p>;
  return (
    <div className="tableau"><table>
      <thead><tr><th>Alerte</th><th>Véhicule</th><th>Détectée</th><th>Responsable</th><th><span className="sr">Action</span></th></tr></thead>
      <tbody>{alertes.map((a) => <LigneAlerte key={a.id} alerte={a} maintenant={maintenant} />)}</tbody>
    </table></div>
  );
}
