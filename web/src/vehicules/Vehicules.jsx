import { useState } from "react";
import useChargement from "../donnees/useChargement.js";
import { lireVehicules, TAILLE_PAGE } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import Pagination from "../commun/Pagination.jsx";
import TableVehicules from "./TableVehicules.jsx";

export default function Vehicules({ contexte }) {
  const { supabase, espaceId } = contexte;
  const [recherche, setRecherche] = useState({ plaque: "", page: 0 });
  const etat = useChargement(() => lireVehicules(supabase, espaceId, recherche), [supabase, espaceId, recherche]);
  return (<>
    <header className="entete"><div>
      <div className="surtitre">Véhicules</div>
      <h1>Votre parc surveillé</h1>
    </div></header>
    <section className="carte">
      <label>Rechercher une plaque
        <input type="search" placeholder="GA-123-AB" value={recherche.plaque} onChange={(e) => setRecherche({ plaque: e.target.value, page: 0 })} /></label>
      <Etat etat={etat}>{({ lignes, total }) => (<>
        <TableVehicules vehicules={lignes} />
        <Pagination page={recherche.page} total={total} taille={TAILLE_PAGE} onPage={(page) => setRecherche({ ...recherche, page })} />
      </>)}</Etat>
    </section>
  </>);
}
