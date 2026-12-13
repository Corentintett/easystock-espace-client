import useChargement from "../donnees/useChargement.js";
import { lireAlertes, lireSynthese } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import CarteStat from "../commun/CarteStat.jsx";
import CarteListe from "../commun/CarteListe.jsx";
import TableauPriorites from "./TableauPriorites.jsx";
import { cartesSynthese, papiersAVerifier, prochainsControles, titreDuJour } from "./synthese.js";
import { dateCourte, heure } from "../commun/formats.js";
import { lien } from "../routage/route.js";

async function chargerAccueil(supabase, espaceId) {
  const [synthese, alertes] = await Promise.all([lireSynthese(supabase, espaceId), lireAlertes(supabase, espaceId)]);
  return { synthese, alertes };
}

export default function Accueil({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const etat = useChargement(() => chargerAccueil(supabase, espaceId), [supabase, espaceId]);
  return <Etat etat={etat}>{({ synthese, alertes }) => (
    <>
      <header className="entete">
        <div>
          <div className="surtitre">Bonjour {membre.nom.split(" ")[0]}</div>
          <h1>{titreDuJour(synthese.nouvelles)}</h1>
          <p className="sous-titre">{synthese.dernier_passage ? `Dernier passage au SIV le ${dateCourte(synthese.dernier_passage)} à ${heure(synthese.dernier_passage)}` : "Premier passage au SIV la nuit prochaine"}</p>
        </div>
        <a className="bouton clair" href={lien("controles")}>Voir les contrôles de la nuit</a>
      </header>
      <section aria-label="Synthèse" className="grille">{cartesSynthese(synthese).map((c) => <CarteStat key={c.titre} {...c} />)}</section>
      <TableauPriorites alertes={alertes} membreId={membre.id} />
      <section className="grille-large">
        <CarteListe titre="À vérifier dans vos papiers" texte="Sans carte grise lisible, le SIV ne peut pas être interrogé." lignes={papiersAVerifier(synthese)} lienHref={lien("import")} lienTexte="Déposer les cartes grises manquantes" />
        <CarteListe titre="Prochains contrôles" texte="Chaque véhicule repasse au SIV au moins une fois par mois." lignes={prochainsControles(synthese)} lienHref={lien("controles")} lienTexte="Voir les contrôles" />
      </section>
    </>
  )}</Etat>;
}
