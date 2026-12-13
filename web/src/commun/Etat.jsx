// Chargement, erreur ou contenu : jamais d'écran vide.
export default function Etat({ etat, children }) {
  if (etat.statut === "chargement") {
    return <p role="status" className="discret">Chargement…</p>;
  }
  if (etat.statut === "erreur") {
    return (
      <div role="alert" className="carte erreur">
        <b>Impossible d'afficher cette partie.</b>
        <span>{etat.erreur.message}</span>
        <button className="bouton clair" type="button" onClick={etat.recharger}>Réessayer</button>
      </div>
    );
  }
  return children(etat.donnees);
}
