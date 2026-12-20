import { useState } from "react";
import EnteteImport from "./EnteteImport.jsx";
import DepotFlotte from "./DepotFlotte.jsx";
import DepotCartesGrises from "./DepotCartesGrises.jsx";
import EtatParc from "./EtatParc.jsx";
import { aLeControleSiv, EncartOffreSiv } from "../offre/index.js";

// Sans contrôle SIV : la flotte seule, et l'offre à la place des cartes grises.
export default function Import({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const [version, setVersion] = useState(0);
  const rafraichir = () => setVersion((v) => v + 1);
  const avecSiv = aLeControleSiv(membre.espace);
  return (<>
    <EnteteImport avecSiv={avecSiv} />
    <div className="grille-large">
      <DepotFlotte supabase={supabase} espaceId={espaceId} peutImporter={membre.role === "admin"} onImporte={rafraichir} avecSiv={avecSiv} />
      {avecSiv ? <DepotCartesGrises supabase={supabase} espaceId={espaceId} onDepose={rafraichir} /> : <EncartOffreSiv />}
    </div>
    {avecSiv && <EtatParc supabase={supabase} espaceId={espaceId} peutDeposer={membre.role !== "lecture"} version={version} />}
  </>);
}
