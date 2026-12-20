import { useState } from "react";
import DepotFlotte from "./DepotFlotte.jsx";
import DepotCartesGrises from "./DepotCartesGrises.jsx";
import EtatParc from "./EtatParc.jsx";
import { aLeControleSiv, EncartOffreSiv } from "../offre/index.js";

export default function Import({ contexte }) {
  const { supabase, espaceId, membre } = contexte;
  const [version, setVersion] = useState(0);
  const rafraichir = () => setVersion((v) => v + 1);
  return (<>
    <header><div className="surtitre">Importer</div>
      <h1>Votre flotte et vos cartes grises</h1>
      <p className="sous-titre">Deux étapes : la liste des véhicules à surveiller, puis la carte grise de chacun. Les véhicules prêts entrent dans le prochain passage de nuit.</p>
    </header>
    <div className="grille-large">
      <DepotFlotte supabase={supabase} espaceId={espaceId} peutImporter={membre.role === "admin"} onImporte={rafraichir} />
      {aLeControleSiv(membre.espace)
        ? <DepotCartesGrises supabase={supabase} espaceId={espaceId} onDepose={rafraichir} />
        : <EncartOffreSiv />}
    </div>
    <EtatParc supabase={supabase} espaceId={espaceId} peutDeposer={membre.role !== "lecture"} version={version} />
  </>);
}
