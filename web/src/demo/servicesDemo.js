// Démo d'un espace aux services choisis : ?services=preparation montre un espace
// sans contrôle SIV, donc avec l'offre du contrôle des cartes grises.
const CONNUS = ["controle_siv", "preparation"];

export function servicesDemandes(recherche) {
  const valeur = new URLSearchParams(recherche).get("services");
  if (!valeur) return null;
  return valeur.split(",").filter((s) => CONNUS.includes(s));
}

export function avecServices(jeu, services) {
  if (!services) return jeu;
  const membres = jeu.tables.membres.map((m) => ({ ...m, espace: { ...m.espace, services } }));
  return { ...jeu, tables: { ...jeu.tables, membres } };
}
