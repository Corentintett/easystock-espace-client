import { resultat } from "../commun/libelles.js";

const RESULTATS = ["en_regle", "vole", "titulaire_change", "gage", "procedure_ve", "immobilisation", "sans_reponse"];
const PERIODES = [["nuit", "Dernière nuit"], ["7j", "7 jours"], ["30j", "30 jours"], ["tout", "Tout"]];

export default function FiltresControles({ filtres, onChange, onExporter }) {
  const changer = (cle) => (e) => onChange({ ...filtres, [cle]: e.target.value, page: 0 });
  return (
    <div className="filtres">
      <label>Rechercher une plaque
        <input type="search" placeholder="GA-123-AB" value={filtres.plaque} onChange={changer("plaque")} /></label>
      <label>Résultat
        <select value={filtres.resultat} onChange={changer("resultat")}>
          <option value="">Tous</option>
          {RESULTATS.map((r) => <option key={r} value={r}>{resultat(r).libelle}</option>)}
        </select></label>
      <label>Période
        <select value={filtres.periode} onChange={changer("periode")}>
          {PERIODES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select></label>
      <button type="button" className="bouton clair" onClick={onExporter}>Exporter (Excel)</button>
    </div>
  );
}
