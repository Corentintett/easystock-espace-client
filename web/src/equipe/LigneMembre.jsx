import { useState } from "react";
import Pastille from "../commun/Pastille.jsx";
import useAction from "../commun/useAction.js";
import { modifierMembre } from "../donnees/actions.api.js";
import { role, ORDRE_ROLES } from "../commun/libelles.js";
import { ilYa } from "../commun/formats.js";

export default function LigneMembre({ supabase, membre, onModifie }) {
  const [edition, setEdition] = useState(null);
  const [etat, enregistrer] = useAction(() => modifierMembre(supabase, membre.id, edition), () => { setEdition(null); onModifie(); });
  const visite = membre.user_id ? (membre.derniere_visite ? ilYa(membre.derniere_visite) : "jamais venue") : "pas encore connectée";
  if (!edition) return (
    <tr>
      <td><b>{membre.nom}</b><br /><span className="discret">{membre.email}</span></td>
      <td><Pastille ton={role(membre.role).ton}>{role(membre.role).libelle}</Pastille></td>
      <td>{membre.perimetre ?? "Tout le parc"}</td><td>{visite}</td>
      <td><button type="button" className="bouton clair" onClick={() => setEdition({ role: membre.role, perimetre: membre.perimetre ?? "" })}>Modifier</button></td>
    </tr>);
  return (
    <tr>
      <td><b>{membre.nom}</b></td>
      <td><select aria-label="Nouveau rôle" value={edition.role} onChange={(e) => setEdition({ ...edition, role: e.target.value })}>{ORDRE_ROLES.map((r) => <option key={r} value={r}>{role(r).libelle}</option>)}</select></td>
      <td><input aria-label="Nouveau périmètre" value={edition.perimetre} placeholder="Tout le parc" onChange={(e) => setEdition({ ...edition, perimetre: e.target.value })} /></td>
      <td>{etat.statut === "erreur" && <span role="alert">{etat.erreur.message}</span>}</td>
      <td><button type="button" className="bouton" onClick={() => enregistrer()}>Enregistrer</button></td>
    </tr>);
}
