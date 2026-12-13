export default function Pagination({ page, total, taille, onPage }) {
  const derniere = Math.max(0, Math.ceil(total / taille) - 1);
  const debut = total === 0 ? 0 : page * taille + 1;
  return (
    <div className="entete">
      <span className="discret">{debut}–{Math.min(total, (page + 1) * taille)} sur {total}</span>
      <div className="filtres">
        <button type="button" className="bouton clair" disabled={page === 0} onClick={() => onPage(page - 1)}>Page précédente</button>
        <button type="button" className="bouton clair" disabled={page >= derniere} onClick={() => onPage(page + 1)}>Page suivante</button>
      </div>
    </div>
  );
}
