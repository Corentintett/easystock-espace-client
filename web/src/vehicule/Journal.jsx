import { dateCourte, heure } from "../commun/formats.js";

export default function Journal({ notes }) {
  const triees = notes.toSorted((a, b) => b.cree_le.localeCompare(a.cree_le));
  return (
    <section className="carte">
      <h2>Journal</h2>
      {triees.length === 0 && <p className="discret">Aucune note pour l'instant.</p>}
      {triees.map((n) => (
        <div key={n.id}><b>{n.auteur}</b> · {dateCourte(n.cree_le)} {heure(n.cree_le)}<br /><span className="discret">{n.texte}</span></div>
      ))}
    </section>
  );
}
