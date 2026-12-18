import useChargement from "../donnees/useChargement.js";
import { lirePreparationsFaites } from "../donnees/factures.api.js";
import Etat from "../commun/Etat.jsx";
import { jour } from "../commun/formats.js";
import { typePreparation } from "../preparations/libelles.js";
import { facturables } from "../factures/factures.js";

// Préparations faites et pas encore facturées de l'espace choisi.
export default function ChoixPreparations({ supabase, espaceId, choisies, basculer }) {
  const etat = useChargement(() => (espaceId ? lirePreparationsFaites(supabase, espaceId) : Promise.resolve([])), [supabase, espaceId]);
  if (!espaceId) return null;
  return (
    <fieldset className="colonne-fiche"><legend>Préparations facturées (facultatif)</legend>
      <Etat etat={etat}>{(preparations) => facturables(preparations).length === 0
        ? <p className="discret">Aucune préparation faite à facturer dans cet espace.</p>
        : facturables(preparations).map((p) => (
          <label key={p.id} className="choix"><input type="checkbox" checked={choisies.includes(p.id)} onChange={() => basculer(p.id)} />
            {p.plaque} · {typePreparation(p.type)} · faite le {jour(p.cloturee_le)}</label>))}</Etat>
    </fieldset>
  );
}
