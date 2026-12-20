import { useState } from "react";
import useChargement from "../donnees/useChargement.js";
import { lireVehicules, TAILLE_PAGE } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import Pagination from "../commun/Pagination.jsx";
import TableVehicules from "./TableVehicules.jsx";
import { aLeControleSiv } from "../offre/index.js";

export default function Vehicules({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const avecSiv = aLeControleSiv(membre?.espace);
  const [recherche, setRecherche] = useState({ plaque: "", page: 0 });
  const etat = useChargement(() => lireVehicules(supabase, espaceId, recherche), [supabase, espaceId, recherche]);
  return (<>
    <header className="entete"><div>
      <div className="surtitre">Véhicules</div>
      <h1>{avecSiv ? "Votre parc surveillé" : "Votre parc"}</h1>
    </div></header>
    <section className="carte">
      <label>Rechercher une plaque
        <input type="search" placeholder="GA-123-AB" value={recherche.plaque} onChange={(e) => setRecherche({ plaque: e.target.value, page: 0 })} /></label>
      <Etat etat={etat}>{({ lignes, total }) => (<>
        <TableVehicules vehicules={lignes} avecSiv={avecSiv} />
        <Pagination page={recherche.page} total={total} taille={TAILLE_PAGE} onPage={(page) => setRecherche({ ...recherche, page })} />
      </>)}</Etat>
    </section>
  </>);
}
