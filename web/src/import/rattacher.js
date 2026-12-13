// Cartes grises déposées en lot : la plaque est lue dans le nom du fichier.
import { plaqueDuNomDeFichier } from "./plaque.js";

export function rattacherFichiers(fichiers, vehicules) {
  const parPlaque = new Map(vehicules.map((v) => [v.plaque, v.id]));
  const prets = [];
  const refuses = [];
  for (const fichier of fichiers) {
    const plaque = plaqueDuNomDeFichier(fichier.name);
    if (!plaque) refuses.push({ nom: fichier.name, raison: "aucune plaque dans le nom du fichier" });
    else if (!parPlaque.has(plaque)) refuses.push({ nom: fichier.name, raison: `${plaque} n'est pas dans votre flotte` });
    else prets.push({ fichier, vehiculeId: parPlaque.get(plaque), plaque });
  }
  return { prets, refuses };
}

// Chaque fichier est indépendant : un échec est noté et le lot continue.
export async function deposerLot(prets, deposer, avancement) {
  const echecs = [];
  for (const [index, { fichier, vehiculeId }] of prets.entries()) {
    try {
      await deposer(vehiculeId, fichier);
    } catch (erreur) {
      echecs.push({ nom: fichier.name, raison: erreur.message });
    }
    avancement(index + 1, prets.length);
  }
  return { deposes: prets.length - echecs.length, echecs };
}
