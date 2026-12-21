// Coordonnées bancaires d'EasyStock, les mêmes que sur les factures Pennylane.
const COMPTE = [
  ["Titulaire", "EASYSTOCK"],
  ["Banque", "CIC"],
  ["IBAN", "FR76 3006 6102 2800 0203 0640 294"],
  ["BIC", "CMCIFRPP"],
];

export default function CoordonneesVirement() {
  return (
    <section className="carte">
      <h2>Payer par virement</h2>
      <dl className="coordonnees-virement">
        {COMPTE.map(([libelle, valeur]) => <div key={libelle}><dt>{libelle}</dt><dd>{valeur}</dd></div>)}
      </dl>
      <p className="discret">Indiquez le numéro de facture en référence du virement, par exemple F-2026118.</p>
    </section>
  );
}
