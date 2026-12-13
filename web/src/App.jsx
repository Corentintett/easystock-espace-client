import useSession from "./session/useSession.js";
import Connexion from "./connexion/Connexion.jsx";
import EspaceClient from "./EspaceClient.jsx";

export default function App({ supabase, retour }) {
  const session = useSession(supabase);
  if (session.statut === "chargement") return <p role="status" className="connexion">Chargement…</p>;
  if (session.statut === "deconnecte") return <Connexion supabase={supabase} retour={retour} />;
  return <EspaceClient supabase={supabase} user={session.user} />;
}
