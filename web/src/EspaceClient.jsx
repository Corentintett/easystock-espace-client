import useChargement from "./donnees/useChargement.js";
import { lireMesEspaces } from "./donnees/lecture.api.js";
import { noterVisite } from "./donnees/actions.api.js";
import { seDeconnecter } from "./session/auth.api.js";
import Etat from "./commun/Etat.jsx";
import SansEspace from "./cadre/SansEspace.jsx";
import Cadre from "./cadre/Cadre.jsx";

// Lit les espaces de la personne et note sa visite dans le premier.
async function ouvrirEspace(supabase, userId) {
  const membres = await lireMesEspaces(supabase, userId);
  if (membres.length > 0) await noterVisite(supabase, membres[0].espace.id);
  return membres;
}

export default function EspaceClient({ supabase, user }) {
  const etat = useChargement(() => ouvrirEspace(supabase, user.id), [supabase, user.id]);
  return <Etat etat={etat}>{(membres) => membres.length === 0
    ? <SansEspace email={user.email} onDeconnexion={() => seDeconnecter(supabase)} />
    : <Cadre supabase={supabase} membre={membres[0]} />}</Etat>;
}
