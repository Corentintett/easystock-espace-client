import Pastille from "../commun/Pastille.jsx";
import { euros, jour } from "../commun/formats.js";
import { lien } from "../routage/route.js";
import { peutPayer, statutFacture } from "./factures.js";

export default function LigneFacture({ facture: f, onTelecharger }) {
  const s = statutFacture(f.statut);
  const preparations = f.preparations ?? [];
  return (
    <tr>
      <td><b>{f.numero}</b></td>
      <td>{jour(f.emise_le)}</td>
      <td>{euros(f.montant_ht)}</td>
      <td>{euros(f.montant_ttc)}</td>
      <td><Pastille ton={s.ton}>{s.libelle}</Pastille>{f.payee_le && <div className="discret">le {jour(f.payee_le)}</div>}</td>
      <td>{preparations.map((p, i) => <a key={p.preparation_id} href={lien("preparation", p.preparation_id)}>Préparation {i + 1} </a>)}</td>
      <td><div className="filtres">
        {peutPayer(f) && <a className="bouton" href={f.lien_paiement} target="_blank" rel="noopener noreferrer">Payer</a>}
        <button className="bouton clair" type="button" onClick={() => onTelecharger(f.chemin)}>Télécharger le PDF</button>
      </div></td>
    </tr>
  );
}
