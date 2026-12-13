// Test d'intégration : connexion → espace → accueil → fiche → traitement,
// sur un jeu de données figé et un faux client Supabase.
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App.jsx";
import { fauxSupabase } from "./test/fauxSupabase.js";

const membre = { id: "m1", role: "admin", nom: "Camille Martin", espace: { id: "e1", nom: "Loueur Démo SAS" } };
const vehicule = { id: "v1", plaque: "GA-123-AB", modele: "Peugeot 2008", client: "Transports Rivière" };
const alerte = { id: "a1", type: "vole", etape: "nouvelle", ouverte_le: "2026-12-13T03:00:00+01:00", vehicule, responsable: null, notes: [] };

function client(session, membres = [membre]) {
  const sb = fauxSupabase({
    tables: { membres, alertes: [alerte], vehicules: [vehicule], controles: [] },
    rpc: { espace_synthese: { vehicules: 1, alertes_ouvertes: 1, nouvelles: 1, levees_mois: 0, papiers: {} } },
  });
  sb.auth = {
    getSession: () => Promise.resolve({ data: { session }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: vi.fn() } } }),
    signInWithOtp: vi.fn().mockResolvedValue({ error: null }),
    signOut: vi.fn().mockResolvedValue({ error: null }),
  };
  return sb;
}

describe("App, de bout en bout", () => {
  it("demande la connexion sans session", async () => {
    render(<App supabase={client(null)} retour="https://x" />);
    expect(await screen.findByText("Se connecter à votre espace")).toBeInTheDocument();
  });
  it("ouvre l'espace, note la visite, puis traite une alerte depuis la fiche", async () => {
    window.location.hash = "#/";
    const sb = client({ user: { id: "u1", email: "camille@demo.fr" } });
    render(<App supabase={sb} retour="https://x" />);
    expect(await screen.findByText("1 alerte à traiter")).toBeInTheDocument();
    expect(screen.getByText("Loueur Démo SAS")).toBeInTheDocument();
    expect(sb.appels.some((a) => a.rpc === "visite_noter")).toBe(true);
    act(() => { window.location.hash = "#/vehicule/v1"; window.dispatchEvent(new HashChangeEvent("hashchange")); });
    expect(await screen.findByRole("heading", { name: "GA-123-AB" })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Étape"), { target: { value: "en_cours" } });
    fireEvent.click(screen.getByText("Enregistrer"));
    await waitFor(() => expect(sb.appels.some((a) => a.rpc === "alerte_traiter")).toBe(true));
  });
  it("dit quand l'adresse n'a aucun espace", async () => {
    render(<App supabase={client({ user: { id: "u9", email: "inconnu@x.fr" } }, [])} retour="https://x" />);
    expect(await screen.findByText("Aucun espace pour cette adresse")).toBeInTheDocument();
  });
});
