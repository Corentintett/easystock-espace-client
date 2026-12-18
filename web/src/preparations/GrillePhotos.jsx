import Etat from "../commun/Etat.jsx";
import usePhotosSignees from "./usePhotosSignees.js";
import Photo from "./Photo.jsx";

export default function GrillePhotos({ supabase, photos }) {
  const etat = usePhotosSignees(supabase, photos);
  if (photos.length === 0) return null;
  return (
    <section className="carte"><h2>Photos ({photos.length})</h2>
      <Etat etat={etat}>{(signees) => <div className="photos">{signees.map((p) => <Photo key={p.id} photo={p} />)}</div>}</Etat>
    </section>
  );
}
