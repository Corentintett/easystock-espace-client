import Detections from "./Detections.jsx";
import Etapes from "./Etapes.jsx";
import GrilleTarifaire from "./GrilleTarifaire.jsx";
import EstimationParc from "./EstimationParc.jsx";

// Page d'offre du contrôle des cartes grises, pour un espace qui ne l'a pas.
export default function OffreSiv({ contexte }) {
  return (<>
    <header>
      <div className="surtitre">Contrôle des cartes grises · <span className="pastille ton-orange">En plus</span></div>
      <h1>Votre parc, surveillé 24 h/24</h1>
      <p className="sous-titre">Des milliers de cartes grises vérifiées chaque jour auprès du SIV, les alertes chaque matin, un suivi jusqu'à la levée.</p>
    </header>
    <Detections />
    <section className="carte">
      <h2>La preuve</h2>
      <p>Chaque cas arrive avec son certificat du SIV daté, et tout est archivé.</p>
    </section>
    <Etapes />
    <div className="grille-large">
      <GrilleTarifaire />
      <EstimationParc nomEspace={contexte.membre.espace.nom} />
    </div>
  </>);
}
