// Taille d'un fichier lisible : 16 o, 2 Ko, 3,4 Mo. Vide si elle est inconnue.
export function tailleFichier(octets) {
  if (!Number.isFinite(octets) || octets < 0) return "";
  if (octets < 1024) return `${octets} o`;
  if (octets < 1024 * 1024) return `${Math.round(octets / 1024)} Ko`;
  return `${(octets / 1024 / 1024).toFixed(1).replace(".", ",")} Mo`;
}
