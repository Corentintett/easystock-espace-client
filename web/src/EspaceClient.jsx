import useChargement from "./donnees/useChargement.js";
import { lireMesEspaces } from "./donnees/lecture.api.js";
import { noterVisite } from "./donnees/actions.api.js";
import { lireOperateur } from "./donnees/atelier.api.js";
import Etat from "./commun/Etat.jsx";
import Aiguillage from "./cadre/Aiguillage.jsx";

// Lit les espaces de la personne et si elle est opératrice EasyStock ; un
// client voit sa visite notée dans son premier espace.
async function ouvrirEspace(supabase, userId) {
  const [membres, operateur] = await Promise.all([lireMesEspaces(supabase, userId), lireOperateur(supabase, userId)]);
  if (!operateur && membres.length > 0) await noterVisite(supabase, membres[0].espace.id);
  return { membres, operateur };
}

export default function EspaceClient({ supabase, user }) {
  const etat = useChargement(() => ouvrirEspace(supabase, user.id), [supabase, user.id]);
  return <Etat etat={etat}>{(ouvert) => <Aiguillage supabase={supabase} user={user} {...ouvert} />}</Etat>;
}
