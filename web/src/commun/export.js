// Export Excel d'un tableau affiché. L'écriture du fichier est injectée.
import * as XLSX from "xlsx";

export function classeur(lignes, colonnes) {
  const donnees = lignes.map((l) => Object.fromEntries(colonnes.map((c) => [c.titre, c.valeur(l)])));
  const feuille = XLSX.utils.json_to_sheet(donnees, { header: colonnes.map((c) => c.titre) });
  const livre = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(livre, feuille, "Export");
  return livre;
}

export function exporter(lignes, colonnes, nom, ecrire = XLSX.writeFile) {
  if (lignes.length === 0) throw new Error("Rien à exporter : le tableau est vide.");
  ecrire(classeur(lignes, colonnes), nom);
}
