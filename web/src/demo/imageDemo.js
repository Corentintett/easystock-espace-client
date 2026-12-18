// Image tenant lieu de photo ou de PDF dans la démo : le nom du fichier sur fond gris.
export function imageDemo(chemin) {
  const nom = chemin.split("/").pop().replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#eeece7"/>`
    + `<text x="200" y="150" font-family="Poppins, Arial" font-size="22" text-anchor="middle" fill="#5c5b57">${nom}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
