import { useState } from "react";
import useAction from "../commun/useAction.js";
import { poserLienPaiement } from "../donnees/factures.api.js";

// Corentin colle le lien de paiement Stripe de la facture ; le client voit alors
// un bouton « Payer » sur sa facture. Un champ vidé retire le lien.
export default function LienPaiement({ supabase, facture: f, onPose }) {
  const [lien, setLien] = useState(f.lien_paiement ?? "");
  const [etat, poser] = useAction(() => poserLienPaiement(supabase, f.id, lien), onPose);
  return (<>
    <label>Lien de paiement Stripe<input type="url" value={lien} placeholder="https://buy.stripe.com/…" onChange={(e) => setLien(e.target.value)} /></label>
    <button className="bouton clair" type="button" disabled={etat.statut === "enCours"} onClick={() => poser()}>Enregistrer le lien</button>
    {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
  </>);
}
