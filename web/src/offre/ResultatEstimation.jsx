import { euros, milliers, pluriel } from "../commun/formats.js";
import { MINIMUM_MENSUEL, PARC_SUR_DEVIS } from "./grille.js";

// Le résultat de l'estimation, selon l'état de la saisie (une entrée par état).
const AFFICHAGES = {
  vide: () => <p className="discret">Saisissez le nombre de véhicules à contrôler.</p>,
  invalide: () => <p className="erreur" role="alert">Saisissez un nombre entier de véhicules, à partir de 1.</p>,
  devis: () => (<><div className="chiffre">Sur devis</div>
    <p className="discret">Au-delà de {milliers(PARC_SUR_DEVIS - 1)} véhicules, nous établissons un prix sur mesure.</p></>),
  prix: (e) => (<><div className="chiffre">{euros(e.montant)} HT par mois</div>
    <p className="discret">{e.minimum ? `Minimum mensuel de ${euros(MINIMUM_MENSUEL)} HT appliqué.`
      : `${pluriel(e.nombre, "véhicule")} × ${euros(e.prixUnitaire)} HT.`}</p></>),
};

export default function ResultatEstimation({ estimation }) {
  return AFFICHAGES[estimation.etat](estimation);
}
