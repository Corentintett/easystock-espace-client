import Logo from "../cadre/Logo.jsx";
import { lien } from "../routage/route.js";

const LIENS = [
  { page: "atelier", libelle: "Demandes", aussi: "atelier-preparation" },
  { page: "atelier-factures", libelle: "Factures" },
  { page: "atelier-documents", libelle: "Documents" },
];

export default function EnteteAtelier({ operateur, page, onDeconnexion }) {
  return (
    <nav className="barre-atelier" aria-label="Menu de l'atelier">
      <Logo />
      {LIENS.map((l) => <a key={l.page} href={lien(l.page)} className={l.page === page || l.aussi === page ? "actif" : undefined}>{l.libelle}</a>)}
      <span className="pied">{operateur.nom} · EasyStock <a className="lien" href="#/mot-de-passe">Mot de passe</a> · <button type="button" className="lien" onClick={onDeconnexion}>Se déconnecter</button></span>
    </nav>
  );
}
