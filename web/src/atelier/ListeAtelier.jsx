import useChargement from "../donnees/useChargement.js";
import { lireDemandesAtelier } from "../donnees/atelier.api.js";
import Etat from "../commun/Etat.jsx";
import CarteDemande from "./CarteDemande.jsx";
import { trierAtelier } from "./ordre.js";

const CLOSES_MONTREES = 20;

export default function ListeAtelier({ supabase, operateur }) {
  const etat = useChargement(() => lireDemandesAtelier(supabase).then(trierAtelier), [supabase]);
  return (<>
    <header><div className="surtitre">Bonjour {operateur.nom}</div><h1>Préparations à faire</h1></header>
    <Etat etat={etat}>{({ aFaire, closes }) => (<>
      <section className="colonne-fiche" aria-label="À faire">
        {aFaire.length === 0 && <p className="carte discret">Rien à faire pour l'instant.</p>}
        {aFaire.map((p) => <CarteDemande key={p.id} preparation={p} />)}
      </section>
      {closes.length > 0 && <section className="colonne-fiche" aria-label="Closes récemment"><h2>Closes récemment</h2>
        {closes.slice(0, CLOSES_MONTREES).map((p) => <CarteDemande key={p.id} preparation={p} />)}</section>}
    </>)}</Etat>
  </>);
}
