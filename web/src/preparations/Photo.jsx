import { heure, jour } from "../commun/formats.js";
import { vue } from "./libelles.js";

export default function Photo({ photo }) {
  return (
    <figure className="photo">
      <a href={photo.url} target="_blank" rel="noopener"><img src={photo.url} alt={vue(photo.vue)} loading="lazy" /></a>
      <figcaption><b>{vue(photo.vue)}</b><br />
        Déposée le {jour(photo.deposee_le)} à {heure(photo.deposee_le)}
        {photo.prise_le && <span className="discret"> · prise à {heure(photo.prise_le)}</span>}</figcaption>
    </figure>
  );
}
