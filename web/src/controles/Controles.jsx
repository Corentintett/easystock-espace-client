import { useState } from "react";
import useChargement from "../donnees/useChargement.js";
import { lireSynthese } from "../donnees/lecture.api.js";
import Etat from "../commun/Etat.jsx";
import CarteStat from "../commun/CarteStat.jsx";
import OngletEffectues from "./OngletEffectues.jsx";
import OngletAVenir from "./OngletAVenir.jsx";
import { statsControles } from "./periodes.js";

const ONGLETS = [["effectues", "Effectués"], ["a_venir", "À venir"]];

export default function Controles({ contexte, ecrire }) {
  const { supabase, espaceId } = contexte;
  const [onglet, setOnglet] = useState("effectues");
  const synthese = useChargement(() => lireSynthese(supabase, espaceId), [supabase, espaceId]);
  return (<>
    <header className="entete"><div>
      <div className="surtitre">Contrôles</div>
      <h1>Chaque carte grise, chaque mois, auprès du SIV</h1>
      <p className="sous-titre">Un certificat de situation administrative est demandé pour chaque véhicule et archivé.</p>
    </div></header>
    <div role="tablist" aria-label="Période" className="filtres">
      {ONGLETS.map(([cle, libelle]) => (
        <button key={cle} role="tab" type="button" aria-selected={onglet === cle} className={onglet === cle ? "bouton" : "bouton clair"} onClick={() => setOnglet(cle)}>{libelle}</button>
      ))}
    </div>
    <Etat etat={synthese}>{(s) => <section className="grille">{statsControles(s).map((c) => <CarteStat key={c.titre} {...c} />)}</section>}</Etat>
    {onglet === "effectues" ? <OngletEffectues supabase={supabase} espaceId={espaceId} ecrire={ecrire} /> : <OngletAVenir supabase={supabase} espaceId={espaceId} />}
  </>);
}
