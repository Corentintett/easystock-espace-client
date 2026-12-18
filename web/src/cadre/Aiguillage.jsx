import { seDeconnecter } from "../session/auth.api.js";
import SansEspace from "./SansEspace.jsx";
import Cadre from "./Cadre.jsx";
import Atelier from "../atelier/Atelier.jsx";

// Un opérateur EasyStock va à l'atelier ; un client, à son premier espace.
export default function Aiguillage({ supabase, user, membres, operateur }) {
  if (operateur) return <Atelier supabase={supabase} operateur={operateur} />;
  if (membres.length === 0) return <SansEspace email={user.email} onDeconnexion={() => seDeconnecter(supabase)} />;
  return <Cadre supabase={supabase} membre={membres[0]} />;
}
