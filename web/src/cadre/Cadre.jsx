import useRoute from "../routage/useRoute.js";
import { seDeconnecter } from "../session/auth.api.js";
import Menu from "./Menu.jsx";
import { composantDe } from "../pages.js";

export default function Cadre({ supabase, membre }) {
  const route = useRoute();
  const espaceId = membre.espace.id;
  const Page = composantDe(route.page);
  return (
    <div className="page">
      <Menu membre={membre} page={route.page} onDeconnexion={() => seDeconnecter(supabase)} />
      <main><Page key={`${route.page}/${route.id}`} contexte={{ supabase, espaceId, membre }} id={route.id} /></main>
    </div>
  );
}
