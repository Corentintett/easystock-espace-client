export default function ChoixResponsable({ valeur, equipe, onChange }) {
  return (
    <label>Responsable
      <select value={valeur} onChange={onChange}>
        <option value="">À assigner</option>
        {equipe.filter((m) => m.role !== "lecture").map((m) => <option key={m.id} value={m.id}>{m.nom}</option>)}
      </select></label>
  );
}
