import { describe, expect, it, vi } from "vitest";
import { creerClient, ConfigurationManquante } from "./client.js";

describe("creerClient", () => {
  it("crée le client avec l'adresse et la clé anon", () => {
    const creer = vi.fn().mockReturnValue("client");
    expect(creerClient({ VITE_SUPABASE_URL: "https://x.supabase.co", VITE_SUPABASE_ANON_KEY: "cle" }, creer)).toBe("client");
    expect(creer).toHaveBeenCalledWith("https://x.supabase.co", "cle");
  });
  it("refuse de démarrer sans configuration", () => {
    expect(() => creerClient({ VITE_SUPABASE_URL: "" })).toThrow(ConfigurationManquante);
  });
});
