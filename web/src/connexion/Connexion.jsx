import { useState } from "react";
import Vitrine from "./Vitrine.jsx";
import useEnvoiLien from "./useEnvoiLien.js";
import RetourEnvoi from "./RetourEnvoi.jsx";

export default function Connexion({ supabase, retour }) {
  const [email, setEmail] = useState("");
  const [etat, envoyer] = useEnvoiLien(supabase, retour);
  const soumettre = (evenement) => { evenement.preventDefault(); envoyer(email); };
  return (
    <div className="accueil-connexion">
      <Vitrine />
      <section>
        <form className="carte" onSubmit={soumettre} noValidate>
          <h2>Se connecter à votre espace</h2>
          <p className="discret">Saisissez votre adresse mail professionnelle : nous vous envoyons un lien de connexion.</p>
          <label>Adresse mail
            <input type="email" autoComplete="email" placeholder="prenom.nom@entreprise.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <button className="bouton" type="submit" disabled={etat.statut === "envoi"}>Recevoir mon lien de connexion</button>
          <RetourEnvoi etat={etat} />
          <p className="discret">Pas encore d'accès ? L'admin de votre entreprise peut vous inviter depuis la page Équipe.</p>
        </form>
      </section>
    </div>
  );
}
