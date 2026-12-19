import ChampPdf from "../commun/ChampPdf.jsx";
import { TYPES_DOCUMENT, typeDocument } from "../documents/documents.js";

export default function ChampsDocument({ espaces, saisie, changer, choisirFichier }) {
  return (<>
    <div className="filtres">
      <label>Espace client<select value={saisie.espaceId} onChange={changer("espaceId")}>
        <option value="">Choisir…</option>
        {espaces.map((e) => <option key={e.id} value={e.id}>{e.nom}</option>)}
      </select></label>
      <label>Type<select value={saisie.type} onChange={changer("type")}>
        {TYPES_DOCUMENT.map((t) => <option key={t} value={t}>{typeDocument(t)}</option>)}
      </select></label>
      <label>Titre<input value={saisie.titre} onChange={changer("titre")} placeholder="Contrat 2026-004 signé" /></label>
      <label>Date<input type="date" value={saisie.dateDocument} onChange={changer("dateDocument")} /></label>
    </div>
    <ChampPdf fichier={saisie.fichier} onChange={choisirFichier} />
  </>);
}
