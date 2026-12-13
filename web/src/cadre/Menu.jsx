import Logo from "./Logo.jsx";
import { lien } from "../routage/route.js";
import { role as libelleRole } from "../commun/libelles.js";

const ENTREES = [
  { page: "accueil", libelle: "Accueil", roles: ["admin", "gestionnaire", "lecture"] },
  { page: "controles", libelle: "Contrôles", roles: ["admin", "gestionnaire", "lecture"] },
  { page: "dossiers", libelle: "Résultats et dossiers", roles: ["admin", "gestionnaire", "lecture"] },
  { page: "vehicules", libelle: "Véhicules", roles: ["admin", "gestionnaire", "lecture"], aussi: ["vehicule"] },
  { page: "import", libelle: "Importer flotte et CG", roles: ["admin", "gestionnaire"] },
  { page: "equipe", libelle: "Équipe et accès", roles: ["admin"] },
];

export default function Menu({ membre, page, onDeconnexion }) {
  const visibles = ENTREES.filter((e) => e.roles.includes(membre.role));
  return (
    <nav className="nav" aria-label="Menu principal">
      <Logo />
      <div className="espace">Espace de<b>{membre.espace.nom}</b></div>
      {visibles.map((e) => (
        <a key={e.page} href={lien(e.page)} className={e.page === page || e.aussi?.includes(page) ? "actif" : undefined}>{e.libelle}</a>
      ))}
      <div className="pied">
        {membre.nom} · {libelleRole(membre.role).libelle.toLowerCase()}
        <br />
        <button type="button" className="lien" onClick={onDeconnexion}>Se déconnecter</button>
      </div>
    </nav>
  );
}
