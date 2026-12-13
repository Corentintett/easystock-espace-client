import useChargement from "../donnees/useChargement.js";
import { lirePapiersACorriger, lireSynthese } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import { milliers } from "../commun/formats.js";
import LignePapier from "./LignePapier.jsx";

async function charger(supabase, espaceId) {
  const [synthese, vehicules] = await Promise.all([lireSynthese(supabase, espaceId), lirePapiersACorriger(supabase, espaceId)]);
  return { papiers: synthese.papiers ?? {}, vehicules };
}

export default function EtatParc({ supabase, espaceId, peutDeposer, version }) {
  const etat = useChargement(() => charger(supabase, espaceId), [supabase, espaceId, version]);
  return (
    <section className="carte">
      <h2>État du parc</h2>
      <Etat etat={etat}>{({ papiers, vehicules }) => (<>
        <div className="filtres">
          <span className="pastille ton-vert">Prêts : {milliers(papiers.prete ?? 0)}</span>
          <span className="pastille ton-saumon">Carte grise manquante : {milliers(papiers.manquante ?? 0)}</span>
          <span className="pastille ton-gris">À corriger : {milliers((papiers.illisible ?? 0) + (papiers.autre_vehicule ?? 0))}</span>
        </div>
        {vehicules.length === 0 ? <p className="discret">Toutes les cartes grises sont prêtes.</p> : (
          <div className="tableau"><table>
            <thead><tr><th>Plaque</th><th>Carte grise</th><th>Problème</th><th><span className="sr">Action</span></th></tr></thead>
            <tbody>{vehicules.map((v) => <LignePapier key={v.id} supabase={supabase} espaceId={espaceId} vehicule={v} peutDeposer={peutDeposer} onDepose={etat.recharger} />)}</tbody>
          </table></div>)}
      </>)}</Etat>
    </section>
  );
}
