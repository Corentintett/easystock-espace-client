import { lien } from "../routage/route.js";
import { PAGE_OFFRE } from "./offre.js";

// Remplace le dépôt des cartes grises dans un espace sans contrôle SIV.
export default function EncartOffreSiv() {
  return (
    <section className="carte">
      <div className="filtres"><span className="pastille ton-orange">En plus</span><h2>Les cartes grises</h2></div>
      <p className="discret">Le contrôle des cartes grises n'est pas compris dans votre espace. Ajoutez-le : chaque carte grise est vérifiée chaque nuit auprès du SIV, et vous êtes alerté le matin.</p>
      <a className="bouton clair" href={lien(PAGE_OFFRE)}>Découvrir l'offre</a>
    </section>
  );
}
