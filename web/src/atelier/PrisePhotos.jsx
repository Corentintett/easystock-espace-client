import { VUES_OBLIGATOIRES } from "../preparations/libelles.js";
import { dernierePhotoParVue, vuesManquantes } from "../preparations/preparation.js";
import CasePhoto from "./CasePhoto.jsx";
import Validation from "./Validation.jsx";

export default function PrisePhotos({ supabase, preparation, photos, recharger }) {
  const parVue = dernierePhotoParVue(photos);
  return (
    <section className="carte">
      <h2>Photos de fin de préparation</h2>
      <p className="discret">Les 7 vues sont obligatoires. Elles prouvent l'état du véhicule à cet instant.</p>
      <div className="cases-photo">{VUES_OBLIGATOIRES.map((v) => (
        <CasePhoto key={v} supabase={supabase} preparation={preparation} vue={v} photo={parVue[v]} onDepose={recharger} />
      ))}</div>
      <Validation supabase={supabase} preparationId={preparation.id} manquantes={vuesManquantes(photos)} onFait={recharger} />
    </section>
  );
}
