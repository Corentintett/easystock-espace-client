import { useState } from "react";
import useChargement from "../donnees/useChargement.js";
import { lireControles, TAILLE_PAGE } from "../donnees/lecture.api.js";
import useLienFichier from "../commun/useLienFichier.js";
import Etat from "../commun/Etat.jsx";
import Pagination from "../commun/Pagination.jsx";
import { exporter } from "../commun/export.js";
import FiltresControles from "./FiltresControles.jsx";
import TableControles from "./TableControles.jsx";
import { COLONNES_CONTROLES } from "./colonnes.js";
import { depuisPeriode } from "./periodes.js";

export default function OngletEffectues({ supabase, espaceId, ecrire }) {
  const [filtres, setFiltres] = useState({ plaque: "", resultat: "", periode: "nuit", page: 0 });
  const [erreur, setErreur] = useState(null);
  const { ouvrirFichier, erreur: erreurFichier } = useLienFichier(supabase);
  const etat = useChargement(() => lireControles(supabase, espaceId, { ...filtres, depuis: depuisPeriode(filtres.periode) }), [supabase, espaceId, filtres]);
  const lancerExport = () => {
    setErreur(null);
    try { exporter(etat.donnees?.lignes ?? [], COLONNES_CONTROLES, "controles.xlsx", ecrire); } catch (e) { setErreur(e); }
  };
  return (
    <section className="carte">
      <FiltresControles filtres={filtres} onChange={setFiltres} onExporter={lancerExport} />
      {(erreur || erreurFichier) && <p role="alert" className="carte erreur">{(erreur || erreurFichier).message}</p>}
      <Etat etat={etat}>{({ lignes, total }) => (<>
        <TableControles controles={lignes} onCertificat={(chemin) => ouvrirFichier("certificats", chemin)} />
        <Pagination page={filtres.page} total={total} taille={TAILLE_PAGE} onPage={(page) => setFiltres({ ...filtres, page })} />
      </>)}</Etat>
    </section>
  );
}
