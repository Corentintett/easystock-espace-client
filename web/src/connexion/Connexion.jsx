import { useState } from "react";
import Vitrine from "./Vitrine.jsx";
import useEnvoiLien from "./useEnvoiLien.js";
import useConnexion from "./useConnexion.js";
import RetourEnvoi from "./RetourEnvoi.jsx";

export default function Connexion({ supabase, retour }) {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [envoi, envoyer] = useEnvoiLien(supabase, retour);
  const [connexion, connecter] = useConnexion(supabase);
  const soumettre = (evenement) => { evenement.preventDefault(); connecter(email, motDePasse); };
  const occupe = envoi.statut === "envoi" || connexion.statut === "envoi";
  return (
    <div className="accueil-connexion">
      <Vitrine />
      <section>
        <form className="carte" onSubmit={soumettre} noValidate>
          <h2>Se connecter à votre espace</h2>
          <label>Adresse mail<input type="email" autoComplete="email" placeholder="prenom.nom@entreprise.fr" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Mot de passe<input type="password" autoComplete="current-password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} /></label>
          <button className="bouton" type="submit" disabled={occupe}>Se connecter</button>
          <RetourEnvoi etat={connexion.statut === "erreur" ? connexion : envoi} />
          <p className="discret">Première connexion ou mot de passe oublié ? Recevez un lien par mail, puis choisissez votre mot de passe.</p>
          <button className="bouton clair" type="button" disabled={occupe} onClick={() => envoyer(email)}>Recevoir un lien de connexion</button>
          <p className="discret">Pas encore d'accès ? L'admin de votre entreprise peut vous inviter depuis la page Équipe.</p>
        </form>
      </section>
    </div>
  );
}
