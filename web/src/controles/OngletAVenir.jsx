import { useState } from "react";
import useChargement from "../donnees/useChargement.js";
import { lireAVenir, TAILLE_PAGE } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import Pagination from "../commun/Pagination.jsx";
import TableAVenir from "./TableAVenir.jsx";

export default function OngletAVenir({ supabase, espaceId }) {
  const [page, setPage] = useState(0);
  const etat = useChargement(() => lireAVenir(supabase, espaceId, page), [supabase, espaceId, page]);
  return (
    <section className="carte">
      <Etat etat={etat}>{({ lignes, total }) => (<>
        <TableAVenir vehicules={lignes} />
        <Pagination page={page} total={total} taille={TAILLE_PAGE} onPage={setPage} />
      </>)}</Etat>
    </section>
  );
}
