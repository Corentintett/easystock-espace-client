// Test d'intégration : connexion par mot de passe → espace ouvert → choix
// d'un nouveau mot de passe depuis le menu, sur un faux client Supabase.
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "../App.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const membre = { id: "m1", role: "admin", nom: "Camille Martin", espace: { id: "e1", nom: "Loueur Démo SAS" } };

function client() {
  const sb = fauxSupabase({ tables: { membres: [membre], alertes: [], vehicules: [], controles: [] },
    rpc: { espace_synthese: { vehicules: 0, alertes_ouvertes: 0, nouvelles: 0, levees_mois: 0, papiers: {} } } });
  let ecouteur = () => {};
  const user = { id: "u1", email: "camille@demo.fr", user_metadata: { mot_de_passe_choisi: true } };
  sb.auth = {
    getSession: () => Promise.resolve({ data: { session: null }, error: null }),
    onAuthStateChange: (f) => { ecouteur = f; return { data: { subscription: { unsubscribe: vi.fn() } } }; },
    signInWithPassword: vi.fn(async () => { ecouteur("SIGNED_IN", { user }); return { data: {}, error: null }; }),
    updateUser: vi.fn().mockResolvedValue({ data: {}, error: null }),
    signInWithOtp: vi.fn(), signOut: vi.fn(),
  };
  return sb;
}

const saisir = (label, valeur) => fireEvent.change(screen.getByLabelText(label), { target: { value: valeur } });

describe("mot de passe, de bout en bout", () => {
  it("se connecte, puis change son mot de passe depuis le menu", async () => {
    window.location.hash = "#/";
    const sb = client();
    render(<App supabase={sb} retour="https://x" />);
    await screen.findByLabelText("Adresse mail");
    saisir("Adresse mail", "camille@demo.fr");
    saisir("Mot de passe", "secret123");
    fireEvent.click(screen.getByText("Se connecter"));
    expect(await screen.findByText("Loueur Démo SAS")).toBeInTheDocument();
    expect(screen.queryByText("Choisissez votre mot de passe")).toBeNull();
    act(() => { window.location.hash = "#/mot-de-passe"; window.dispatchEvent(new HashChangeEvent("hashchange")); });
    saisir("Nouveau mot de passe", "nouveau123");
    saisir("Confirmez-le", "nouveau123");
    fireEvent.click(screen.getByText("Enregistrer le mot de passe"));
    await waitFor(() => expect(sb.auth.updateUser).toHaveBeenCalledWith({ password: "nouveau123", data: { mot_de_passe_choisi: true } }));
    expect(await screen.findByText(/Mot de passe enregistré/)).toBeInTheDocument();
  });
});
