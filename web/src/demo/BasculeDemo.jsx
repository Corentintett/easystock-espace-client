// Passage d'une vue à l'autre dans la démo : le client, ou l'atelier EasyStock.
export default function BasculeDemo({ utilisateur }) {
  return (
    <aside className="bascule-demo" aria-label="Démonstration">
      {utilisateur === "atelier"
        ? <a href="?">Démo : voir côté client</a>
        : <a href="?vue=atelier#/atelier">Démo : voir côté EasyStock (atelier)</a>}
    </aside>
  );
}
