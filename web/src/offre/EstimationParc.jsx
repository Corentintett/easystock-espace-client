import { useState } from "react";
import { lireEstimation } from "./estimation.js";
import { lienInteret } from "./interet.js";
import ResultatEstimation from "./ResultatEstimation.jsx";

export default function EstimationParc({ nomEspace }) {
  const [texte, setTexte] = useState("");
  const estimation = lireEstimation(texte);
  const nombre = estimation.nombre ?? null;
  return (
    <section className="carte">
      <h2>Votre estimation</h2>
      <label>Nombre de véhicules
        <input type="number" min="1" step="1" inputMode="numeric" value={texte} onChange={(e) => setTexte(e.target.value)} />
      </label>
      <ResultatEstimation estimation={estimation} />
      <a className="bouton" href={lienInteret(nomEspace, nombre)}>Je suis intéressé</a>
    </section>
  );
}
