import { heure } from "../commun/formats.js";
import { vue as libelleVue } from "../preparations/libelles.js";
import useDepotPhoto from "./useDepotPhoto.js";

// Une case par vue : un toucher ouvre l'appareil photo arrière du téléphone.
export default function CasePhoto({ supabase, preparation, vue, photo, onDepose }) {
  const [etat, deposer] = useDepotPhoto(supabase, preparation, vue, onDepose);
  const choisir = (e) => { const fichier = e.target.files?.[0]; if (fichier) deposer(fichier); };
  const envoi = etat.statut === "enCours";
  return (
    <div>
      <label className={`case-photo${photo ? " prise" : ""}`}>
        <b>{libelleVue(vue)}</b>
        <small>{envoi ? "Envoi…" : photo ? `Déposée à ${heure(photo.deposee_le)} · reprendre` : "Toucher pour photographier"}</small>
        <input type="file" accept="image/*" capture="environment" disabled={envoi} onChange={choisir} />
      </label>
      {etat.statut === "erreur" && <p role="alert" className="carte erreur">{etat.erreur.message}</p>}
    </div>
  );
}
