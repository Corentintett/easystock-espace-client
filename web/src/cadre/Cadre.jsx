import useRoute from "../routage/useRoute.js";
import { seDeconnecter } from "../session/auth.api.js";
import Menu from "./Menu.jsx";
import { composantDe } from "../pages.js";
import { entreesVisibles, pageAffichee } from "./entrees.js";

export default function Cadre({ supabase, membre }) {
  const route = useRoute();
  const espaceId = membre.espace.id;
  const entrees = entreesVisibles(membre);
  const page = pageAffichee(route.page, entrees);
  const Page = composantDe(page);
  return (
    <div className="page">
      <Menu membre={membre} entrees={entrees} page={page} onDeconnexion={() => seDeconnecter(supabase)} />
      <main><Page key={`${page}/${route.id}`} contexte={{ supabase, espaceId, membre }} id={route.id} /></main>
    </div>
  );
}
