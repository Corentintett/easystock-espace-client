import useDepotCartesGrises from "./useDepotCartesGrises.js";
import AvancementDepot from "./AvancementDepot.jsx";

export default function DepotCartesGrises({ supabase, espaceId, onDepose }) {
  const [etat, deposer] = useDepotCartesGrises(supabase, espaceId, onDepose);
  return (
    <section className="carte">
      <div className="filtres"><span className="pastille ton-orange">2</span><h2>Les cartes grises</h2></div>
      <p className="discret">Des PDF ou photos, un par véhicule. Mettez la plaque dans le nom du fichier (ex. GA-123-AB.pdf) : il est rattaché à son véhicule automatiquement.</p>
      <label className="carte depot"><b>Déposer les cartes grises</b><span className="discret">.pdf, .jpg, .png · plusieurs fichiers à la fois</span>
        <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => deposer([...e.target.files])} /></label>
      <AvancementDepot etat={etat} />
    </section>
  );
}
