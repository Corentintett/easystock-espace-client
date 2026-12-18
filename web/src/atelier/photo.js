// Réduction des photos avant l'envoi : une photo de téléphone (4 000 px, 5 Mo)
// passe à 1 600 px en JPEG, assez pour prouver l'état, rapide à envoyer en 4G.
const COTE_MAX = 1600;

export function dimensionsReduites(largeur, hauteur, coteMax = COTE_MAX) {
  if (!largeur || !hauteur) throw new Error("Image vide : reprenez la photo.");
  const echelle = Math.min(1, coteMax / Math.max(largeur, hauteur));
  return { largeur: Math.round(largeur * echelle), hauteur: Math.round(hauteur * echelle) };
}

// Outils du navigateur ; null s'il ne sait pas redessiner (la photo part alors entière).
export function outilsNavigateur() {
  if (typeof createImageBitmap !== "function" || typeof OffscreenCanvas !== "function") return null;
  return {
    ouvrir: (fichier) => createImageBitmap(fichier),
    dessiner: (image, largeur, hauteur) => {
      const toile = new OffscreenCanvas(largeur, hauteur);
      toile.getContext("2d").drawImage(image, 0, 0, largeur, hauteur);
      return toile.convertToBlob({ type: "image/jpeg", quality: 0.82 });
    },
  };
}

export async function reduirePhoto(fichier, outils = outilsNavigateur()) {
  if (!outils) return fichier;
  const image = await outils.ouvrir(fichier);
  const { largeur, hauteur } = dimensionsReduites(image.width, image.height);
  const jpeg = await outils.dessiner(image, largeur, hauteur);
  const nom = fichier.name.replace(/\.[^.]*$/, "") + ".jpg";
  return new File([jpeg], nom, { type: "image/jpeg", lastModified: fichier.lastModified });
}
