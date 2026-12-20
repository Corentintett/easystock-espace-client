import useAction from "../commun/useAction.js";
import { importerFlotte } from "../donnees/actions.api.js";
import { pluriel } from "../commun/formats.js";
import useLectureFlotte from "./useLectureFlotte.js";
import BilanImport from "./BilanImport.jsx";

export default function DepotFlotte({ supabase, espaceId, peutImporter, onImporte, lire, avecSiv = true }) {
  const { apercu, erreur, choisir } = useLectureFlotte(lire);
  const [envoi, envoyer] = useAction(() => importerFlotte(supabase, espaceId, apercu.lignes), onImporte);
  return (
    <section className="carte">
      <div className="filtres">{avecSiv && <span className="pastille ton-orange">1</span>}<h2>La liste des véhicules</h2></div>
      <p className="discret">Un fichier Excel ou CSV avec au minimum l'immatriculation. Le fichier fait foi : un véhicule absent du fichier sort {avecSiv ? "du parc surveillé" : "de votre parc"}.</p>
      {!peutImporter && <p className="discret">Seul un admin de votre espace peut importer la flotte.</p>}
      {peutImporter && <label className="carte depot"><b>Déposer le fichier ici</b><span className="discret">ou cliquer pour choisir · .xlsx, .csv</span>
        <input type="file" accept=".xlsx,.xls,.csv" onChange={(e) => choisir(e.target.files[0])} /></label>}
      {erreur && <p role="alert" className="carte erreur">{erreur.message}</p>}
      {apercu && envoi.statut !== "fait" && (<div className="carte">
        <b>{apercu.nom}</b>
        <span>{pluriel(apercu.lignes.length, "véhicule")} lu(s), {pluriel(apercu.refusees.length, "ligne")} refusée(s)</span>
        {apercu.refusees.slice(0, 5).map((r) => <span key={r.numero} className="discret">Ligne {r.numero} : « {r.valeur} », {r.raison}</span>)}
        <button className="bouton" type="button" disabled={envoi.statut === "enCours" || apercu.lignes.length === 0} onClick={() => envoyer()}>Importer {pluriel(apercu.lignes.length, "véhicule")}</button>
      </div>)}
      {envoi.statut === "erreur" && <p role="alert" className="carte erreur">{envoi.erreur.message}</p>}
      {envoi.statut === "fait" && <BilanImport bilan={envoi.resultat} />}
    </section>
  );
}
