// Client de démonstration : les données du jeu figé, une session ouverte
// d'office, aucun appel réseau. Sert à montrer le site sans base.
import { fauxSupabase } from "../test/fauxSupabase.js";
import { JEU_DEMO } from "./jeuDemo.js";

export function clientDemo(jeu = JEU_DEMO) {
  const client = fauxSupabase({ ...jeu, filtrer: true });
  const session = { user: { id: "demo", email: "camille.martin@loueur-demo.fr" } };
  client.auth = {
    getSession: () => Promise.resolve({ data: { session }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    signInWithOtp: () => Promise.resolve({ error: null }),
    signOut: () => Promise.resolve({ error: null }),
  };
  return client;
}
