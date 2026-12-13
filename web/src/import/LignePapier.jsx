import useAction from "../commun/useAction.js";
import { deposerCarteGrise } from "../donnees/actions.api.js";
import { papier } from "../commun/libelles.js";

export default function LignePapier({ supabase, espaceId, vehicule, peutDeposer, onDepose }) {
  const [etat, deposer] = useAction((fichier) => deposerCarteGrise(supabase, espaceId, vehicule.id, fichier), onDepose);
  const etatPapier = papier(vehicule.carte_grise_etat);
  return (
    <tr>
      <td><b>{vehicule.plaque}</b></td>
      <td>{vehicule.carte_grise_chemin?.split("/").at(-1) ?? "aucune"}</td>
      <td>{etatPapier.libelle}{vehicule.carte_grise_note && <><br /><span className="discret">{vehicule.carte_grise_note}</span></>}</td>
      <td>
        {peutDeposer && etatPapier.action && (
          <label className="bouton clair">{etat.statut === "enCours" ? "Envoi…" : etatPapier.action}
            <input className="sr" type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => e.target.files[0] && deposer(e.target.files[0])} /></label>
        )}
        {etat.statut === "erreur" && <span role="alert" className="discret">{etat.erreur.message}</span>}
      </td>
    </tr>
  );
}
