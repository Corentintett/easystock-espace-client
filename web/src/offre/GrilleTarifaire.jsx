import { CONTROLE_PONCTUEL, INCLUS, MINIMUM_MENSUEL, PALIERS, PARC_SUR_DEVIS } from "./grille.js";
import { euros, milliers } from "../commun/formats.js";

const dernier = PARC_SUR_DEVIS - 1;

export default function GrilleTarifaire() {
  return (
    <section className="carte">
      <h2>Tarifs</h2>
      <p className="discret">En € HT par véhicule et par mois, selon la taille du parc contrôlé.</p>
      <div className="tableau"><table>
        <thead><tr><th>Parc contrôlé</th><th>Prix</th></tr></thead>
        <tbody>
          {PALIERS.map((p) => <tr key={p.jusqua}><td>{p.libelle}</td><td>{euros(p.prix)}</td></tr>)}
          <tr><td>plus de {milliers(dernier)}</td><td>sur devis</td></tr>
        </tbody>
      </table></div>
      <ul className="discret">
        <li>Minimum de {euros(MINIMUM_MENSUEL)} HT par mois. Sans engagement, résiliable au mois.</li>
        <li>Contrôle ponctuel, hors abonnement (avant un achat ou une restitution) : {euros(CONTROLE_PONCTUEL)} HT le certificat.</li>
      </ul>
      <h3>Inclus</h3>
      <ul className="inclus">{INCLUS.map((i) => <li key={i}>{i}</li>)}</ul>
    </section>
  );
}
