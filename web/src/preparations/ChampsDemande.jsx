import { TYPES, typePreparation } from "./libelles.js";
import { dateDuJour } from "../commun/formats.js";

export default function ChampsDemande({ saisie, changer, plaqueFixe }) {
  return (
    <div className="filtres">
      <label>Plaque<input value={saisie.plaque} onChange={changer("plaque")} placeholder="AA-123-AA" disabled={plaqueFixe} autoCapitalize="characters" /></label>
      <label>Type<select value={saisie.type} onChange={changer("type")}>
        {TYPES.map((t) => <option key={t} value={t}>{typePreparation(t)}</option>)}
      </select></label>
      <label>Date voulue<input type="date" value={saisie.souhaiteeLe} min={dateDuJour()} onChange={changer("souhaiteeLe")} /></label>
      <label>Lieu<input value={saisie.lieu} onChange={changer("lieu")} placeholder="Ex. : Flins, allée B, place 12" /></label>
      <label>Commentaire<textarea rows="2" value={saisie.commentaire} onChange={changer("commentaire")} placeholder="Ex. : clé à l'accueil, livraison à 14 h" /></label>
    </div>
  );
}
