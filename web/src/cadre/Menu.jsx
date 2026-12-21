import Logo from "./Logo.jsx";
import { lien } from "../routage/route.js";
import { role as libelleRole } from "../commun/libelles.js";

export default function Menu({ membre, entrees, page, onDeconnexion }) {
  return (
    <nav className="nav" aria-label="Menu principal">
      <Logo />
      <div className="espace">Espace de<b>{membre.espace.nom}</b></div>
      {entrees.map((e) => (
        <a key={e.page} href={lien(e.page)} className={e.page === page || e.aussi?.includes(page) ? "actif" : undefined}>
          {e.libelle}{e.badge && <span className="badge">{e.badge}</span>}
        </a>
      ))}
      <div className="pied">
        {membre.nom} · {libelleRole(membre.role).libelle.toLowerCase()}
        <br />
        <a className="lien" href="#/mot-de-passe">Mot de passe</a> · <button type="button" className="lien" onClick={onDeconnexion}>Se déconnecter</button>
      </div>
    </nav>
  );
}
