import ChampPdf from "../commun/ChampPdf.jsx";
export default function ChampsFacture({ espaces, saisie, changer, choisirFichier }) {
  return (<>
    <div className="filtres">
      <label>Espace client<select value={saisie.espaceId} onChange={changer("espaceId")}>
        <option value="">Choisir…</option>
        {espaces.map((e) => <option key={e.id} value={e.id}>{e.nom}</option>)}
      </select></label>
      <label>Numéro<input value={saisie.numero} onChange={changer("numero")} placeholder="F-2026-001" /></label>
      <label>Date<input type="date" value={saisie.emiseLe} onChange={changer("emiseLe")} /></label>
      <label>Montant HT (€)<input type="number" min="0.01" step="0.01" inputMode="decimal" value={saisie.montantHt} onChange={changer("montantHt")} /></label>
      <label>Montant TTC (€)<input type="number" min="0.01" step="0.01" inputMode="decimal" value={saisie.montantTtc} onChange={changer("montantTtc")} /></label>
    </div>
    <ChampPdf fichier={saisie.fichier} onChange={choisirFichier} />
  </>);
}
