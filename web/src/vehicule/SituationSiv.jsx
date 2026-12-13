import { comparaisonTitulaire } from "./situation.js";

export default function SituationSiv({ vehicule, controles, onFichier }) {
  const comparaison = comparaisonTitulaire(controles);
  const dernier = controles[0];
  return (
    <section className="carte">
      <h2>Ce que dit le SIV</h2>
      {!dernier && <p className="discret">Pas encore contrôlé. Il le sera au prochain passage de nuit si sa carte grise est prête.</p>}
      {comparaison && (
        <div className="grille">
          <div><div className="discret">Avant ({comparaison.avant.date})</div><b>{comparaison.avant.titulaire}</b></div>
          <div><div className="discret">Maintenant ({comparaison.maintenant.date})</div><b>{comparaison.maintenant.titulaire}</b></div>
        </div>
      )}
      <div className="filtres">
        {dernier?.certificat_chemin && <button type="button" className="lien" onClick={() => onFichier("certificats", dernier.certificat_chemin)}>Dernier certificat (PDF)</button>}
        {vehicule.carte_grise_chemin && <button type="button" className="lien" onClick={() => onFichier("cartes-grises", vehicule.carte_grise_chemin)}>Carte grise déposée (scan)</button>}
      </div>
    </section>
  );
}
