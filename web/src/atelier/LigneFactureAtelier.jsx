import { useState } from "react";
import Pastille from "../commun/Pastille.jsx";
import useAction from "../commun/useAction.js";
import { marquerPayee } from "../donnees/factures.api.js";
import { dateDuJour, euros, jour } from "../commun/formats.js";
import { statutFacture } from "../factures/factures.js";
import LienPaiement from "./LienPaiement.jsx";

// Corentin marque la facture payée à la main, quand le virement est reçu.
export default function LigneFactureAtelier({ supabase, facture: f, onPayee }) {
  const [le, setLe] = useState(dateDuJour());
  const [etat, marquer] = useAction(() => marquerPayee(supabase, f.id, le), onPayee);
  const s = statutFacture(f.statut);
  return (
    <tr>
      <td><b>{f.numero}</b><div className="discret">{f.espace?.nom}</div></td>
      <td>{jour(f.emise_le)}</td>
      <td>{euros(f.montant_ttc)}</td>
      <td><Pastille ton={s.ton}>{s.libelle}</Pastille>{f.payee_le && <div className="discret">le {jour(f.payee_le)}</div>}</td>
      <td>{f.statut === "a_payer" && (<div className="filtres">
        <label>Payée le<input type="date" value={le} max={dateDuJour()} onChange={(e) => setLe(e.target.value)} /></label>
        <button className="bouton clair" type="button" disabled={etat.statut === "enCours"} onClick={() => marquer()}>Marquer payée</button>
        {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
        <LienPaiement supabase={supabase} facture={f} onPose={onPayee} />
      </div>)}</td>
    </tr>
  );
}
