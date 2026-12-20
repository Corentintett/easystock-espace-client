import { EncartOffreSiv } from "../offre/index.js";
import { identiteVehicule } from "./situation.js";

// Fiche d'un véhicule dans un espace sans contrôle SIV : son identité, et
// l'offre du contrôle à la place de la situation au SIV.
export default function FicheSansSiv({ vehicule }) {
  return (<>
    <header><div className="surtitre">Véhicule</div><h1>{vehicule.plaque}</h1></header>
    <div className="grille-large">
      <section className="carte">
        <h2>Le véhicule</h2>
        {identiteVehicule(vehicule).map(([libelle, valeur]) => (
          <div key={libelle} className="ligne"><span className="discret">{libelle}</span><b>{valeur}</b></div>
        ))}
      </section>
      <EncartOffreSiv />
    </div>
  </>);
}
