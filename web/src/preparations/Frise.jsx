import { heure, jour } from "../commun/formats.js";
import { etapesFrise } from "./preparation.js";

export default function Frise({ preparation }) {
  return (
    <section className="carte"><h2>Suivi</h2>
      <ol className="historique">{etapesFrise(preparation).map((e) => (
        <li key={e.libelle} className="ligne"><span>{e.libelle}</span>
          <b>{e.jourSeul ? jour(e.date) : `${jour(e.date)} à ${heure(e.date)}`}</b></li>
      ))}</ol>
    </section>
  );
}
