// Client de démonstration : les données du jeu, une session ouverte d'office,
// aucun appel réseau. « atelier » ouvre la vue EasyStock, « demo » l'espace client.
import { fauxSupabase } from "../test/fauxSupabase.js";
import { creerJeuDemo } from "./jeuDemo.js";
import { imageDemo } from "./imageDemo.js";

const COMPTES = { demo: "camille.martin@loueur-demo.fr", atelier: "atelier@easystock.example" };
const garderLocal = (fichier) => (typeof URL.createObjectURL === "function" ? URL.createObjectURL(fichier) : imageDemo(fichier.name));

export function clientDemo(jeu = creerJeuDemo(), utilisateur = "demo") {
  const client = fauxSupabase({ ...jeu, filtrer: true, lienParDefaut: imageDemo, garder: garderLocal });
  const session = { user: { id: utilisateur, email: COMPTES[utilisateur], user_metadata: { mot_de_passe_choisi: true } } };
  client.auth = {
    getSession: () => Promise.resolve({ data: { session }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithOtp: () => Promise.resolve({ error: null }),
    signInWithPassword: () => Promise.resolve({ data: {}, error: null }),
    updateUser: () => Promise.resolve({ data: {}, error: null }),
    signOut: () => Promise.resolve({ error: null }),
  };
  return client;
}
