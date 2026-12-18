import useRoute from "../routage/useRoute.js";
import { PAGES_ATELIER } from "../routage/route.js";
import { seDeconnecter } from "../session/auth.api.js";
import EnteteAtelier from "./EnteteAtelier.jsx";
import { pageAtelier } from "./pagesAtelier.js";

// Vue de l'opérateur EasyStock : les demandes de tous les espaces, sur téléphone.
export default function Atelier({ supabase, operateur }) {
  const route = useRoute(PAGES_ATELIER);
  const Page = pageAtelier(route.page);
  return (
    <div className="atelier">
      <EnteteAtelier operateur={operateur} page={route.page} onDeconnexion={() => seDeconnecter(supabase)} />
      <main><Page key={`${route.page}/${route.id}`} supabase={supabase} operateur={operateur} id={route.id} /></main>
    </div>
  );
}
