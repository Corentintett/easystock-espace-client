import { milliers } from "../commun/formats.js";

export default function BilanImport({ bilan }) {
  const lignes = [
    ["Véhicules ajoutés", bilan.ajoutes], ["Déjà suivis, mis à jour", bilan.mis_a_jour],
    ["Sortis du parc (plus surveillés)", bilan.sortis], ["Lignes refusées (plaque invalide ou en double)", bilan.refuses],
  ];
  return (
    <div role="status" className="carte succes">
      <b>Import terminé</b>
      {lignes.map(([libelle, n]) => <div key={libelle} className="ligne"><span>{libelle}</span><b>{milliers(n)}</b></div>)}
    </div>
  );
}
