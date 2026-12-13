import { useState } from "react";
import useAction from "../commun/useAction.js";
import { inviterMembre } from "../donnees/actions.api.js";
import { emailValide } from "../session/auth.api.js";
import { role, ORDRE_ROLES } from "../commun/libelles.js";

const VIDE = { email: "", nom: "", role: "gestionnaire", perimetre: "" };

export default function Invitation({ supabase, espaceId, onInvite }) {
  const [saisie, setSaisie] = useState(VIDE);
  const [etat, inviter] = useAction(() => inviterMembre(supabase, espaceId, saisie), () => { setSaisie(VIDE); onInvite(); });
  const changer = (cle) => (e) => setSaisie({ ...saisie, [cle]: e.target.value });
  const complet = emailValide(saisie.email) && saisie.nom.trim();
  return (
    <form className="carte" onSubmit={(e) => { e.preventDefault(); inviter(); }}>
      <h2>Inviter une personne</h2>
      <div className="filtres">
        <label>Adresse mail professionnelle<input type="email" value={saisie.email} onChange={changer("email")} placeholder="prenom.nom@entreprise.fr" /></label>
        <label>Nom<input value={saisie.nom} onChange={changer("nom")} placeholder="Prénom Nom" /></label>
        <label>Rôle<select value={saisie.role} onChange={changer("role")}>{ORDRE_ROLES.map((r) => <option key={r} value={r}>{role(r).libelle}</option>)}</select></label>
        <label>Périmètre<input value={saisie.perimetre} onChange={changer("perimetre")} placeholder="Tout le parc" title="Un client ou une agence ; vide = tout le parc" /></label>
        <button className="bouton" type="submit" disabled={!complet || etat.statut === "enCours"}>Ajouter à l'équipe</button>
      </div>
      {etat.statut === "fait" && <p role="status" className="carte succes">Personne ajoutée. Elle se connecte sur ce site avec son adresse mail et reçoit son lien.</p>}
      {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
    </form>
  );
}
