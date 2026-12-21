import { useState } from "react";
import useAction from "../commun/useAction.js";
import { choisirMotDePasse, LONGUEUR_MINIMALE } from "./motDePasse.api.js";
import useOuvertureMotDePasse from "./useOuvertureMotDePasse.js";
import RetourMotDePasse from "./RetourMotDePasse.jsx";

// Bandeau pour choisir (ou changer) son mot de passe, au-dessus de l'espace.
export default function ChoixMotDePasse({ supabase, user }) {
  const [ouvert, fermer] = useOuvertureMotDePasse(Boolean(user.user_metadata?.mot_de_passe_choisi));
  const [saisie, setSaisie] = useState({ motDePasse: "", confirmation: "" });
  const [etat, enregistrer] = useAction(() => choisirMotDePasse(supabase, saisie.motDePasse, saisie.confirmation));
  if (!ouvert) return null;
  const champ = (cle) => ({ type: "password", autoComplete: "new-password", value: saisie[cle], onChange: (e) => setSaisie({ ...saisie, [cle]: e.target.value }) });
  return (
    <form className="carte bandeau-mot-de-passe" onSubmit={(e) => { e.preventDefault(); enregistrer(); }} noValidate>
      <h2>Choisissez votre mot de passe</h2>
      <p className="discret">Vous vous connecterez ensuite avec votre adresse et ce mot de passe, sans attendre de lien ({LONGUEUR_MINIMALE} caractères au moins).</p>
      <label>Nouveau mot de passe<input {...champ("motDePasse")} /></label>
      <label>Confirmez-le<input {...champ("confirmation")} /></label>
      <div className="filtres">
        <button className="bouton" type="submit" disabled={etat.statut === "enCours"}>Enregistrer le mot de passe</button>
        <button className="bouton clair" type="button" onClick={fermer}>Plus tard</button>
      </div>
      <RetourMotDePasse etat={etat} />
    </form>
  );
}
