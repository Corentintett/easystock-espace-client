import useAction from "../commun/useAction.js";
import { deposerPhoto } from "../donnees/atelier.api.js";
import { reduirePhoto } from "./photo.js";

// Une photo prise : réduite, envoyée, enregistrée ; l'erreur reste visible.
export default function useDepotPhoto(supabase, preparation, vue, onDepose, reduire = reduirePhoto) {
  return useAction(async (fichier) => deposerPhoto(supabase, preparation, vue, await reduire(fichier)), onDepose);
}
