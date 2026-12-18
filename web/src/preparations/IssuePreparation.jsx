import { issueDe, mentionGarde } from "./issue.js";
import { heureDuConstat } from "./preparation.js";

// L'issue de la préparation, et la limite de ce que prouvent les photos.
export default function IssuePreparation({ preparation, photos }) {
  const issue = issueDe(preparation);
  const mention = photos.length > 0 ? mentionGarde(heureDuConstat(preparation, photos)) : null;
  return (<>
    <section className={`carte ${issue.ton}`}><h2>{issue.titre}</h2><p>{issue.texte}</p></section>
    {mention && <p className="carte discret" role="note">{mention}</p>}
  </>);
}
