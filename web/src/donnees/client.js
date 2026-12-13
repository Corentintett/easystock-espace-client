// Client Supabase du site : uniquement l'adresse publique et la clé anon.
import { createClient } from "@supabase/supabase-js";

export class ConfigurationManquante extends Error {
  constructor() {
    super("VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY doivent être posées dans web/.env.local.");
    this.name = "ConfigurationManquante";
  }
}

export function creerClient(env, creer = createClient) {
  if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_ANON_KEY) throw new ConfigurationManquante();
  return creer(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY);
}
