import LigneFacture from "./LigneFacture.jsx";

export default function TableFactures({ factures, onTelecharger }) {
  if (factures.length === 0) return <p className="discret">Aucune facture pour l'instant.</p>;
  return (<div className="tableau"><table>
    <thead><tr><th>N°</th><th>Date</th><th>HT</th><th>TTC</th><th>Statut</th><th>Préparations</th><th><span className="sr">Paiement et PDF</span></th></tr></thead>
    <tbody>{factures.map((f) => <LigneFacture key={f.id} facture={f} onTelecharger={onTelecharger} />)}</tbody>
  </table></div>);
}
