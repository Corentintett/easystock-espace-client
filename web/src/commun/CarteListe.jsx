export default function CarteListe({ titre, texte, lignes, lienHref, lienTexte }) {
  return (
    <div className="carte">
      <h2>{titre}</h2>
      {texte && <p className="discret">{texte}</p>}
      {lignes.map((l) => (
        <div key={l.libelle} className="ligne"><span>{l.libelle}</span><b>{l.nombre}</b></div>
      ))}
      {lienHref && <a href={lienHref}>{lienTexte}</a>}
    </div>
  );
}
