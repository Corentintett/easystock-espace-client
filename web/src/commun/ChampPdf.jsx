import { tailleFichier } from "./taille.js";

// Zone de dépôt d'un PDF : on clique ou on glisse le fichier dessus.
export default function ChampPdf({ fichier, onChange }) {
  return (
    <div className={fichier ? "champ-pdf choisi" : "champ-pdf"}>
      <span className="icone-pdf" aria-hidden="true">PDF</span>
      <span className="texte-pdf">
        <b>{fichier ? fichier.name : "Choisir le PDF"}</b>
        <small>{fichier ? `${tailleFichier(fichier.size)} · Changer` : "ou le glisser ici"}</small>
      </span>
      <input key={fichier ? "plein" : "vide"} type="file" aria-label="PDF" accept="application/pdf,.pdf" onChange={onChange} />
    </div>
  );
}
