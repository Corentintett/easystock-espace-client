import useChargement from "../donnees/useChargement.js";
import { lienFichier } from "../donnees/lecture.api.js";
import { ordonnerPhotos } from "./preparation.js";

// Les photos sont privées : chacune s'affiche par un lien signé de 5 minutes.
export default function usePhotosSignees(supabase, photos) {
  return useChargement(() => Promise.all(ordonnerPhotos(photos).map(async (p) =>
    ({ ...p, url: await lienFichier(supabase, "preparations", p.chemin) }))), [supabase, photos]);
}
