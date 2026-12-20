// Grille tarifaire du contrôle des cartes grises : le seul endroit à changer.
// Prix en € HT par véhicule et par mois ; le palier dépend de la taille du parc
// contrôlé et s'applique à tout le parc.
export const PALIERS = [
  { jusqua: 100, prix: 2, libelle: "1 à 100 véhicules" },
  { jusqua: 500, prix: 1.5, libelle: "101 à 500" },
  { jusqua: 2000, prix: 1, libelle: "501 à 2 000" },
];
export const PARC_SUR_DEVIS = 2001;
export const MINIMUM_MENSUEL = 49;
export const CONTROLE_PONCTUEL = 2;
export const CONTACT = "contact@easy-stock.fr";

export const INCLUS = [
  "Lecture des cartes grises déposées",
  "Alertes chaque matin",
  "Suivi jusqu'à la levée",
  "Certificats archivés",
  "Récapitulatif chaque semaine",
];
