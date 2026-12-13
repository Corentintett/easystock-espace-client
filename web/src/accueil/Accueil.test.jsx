import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Accueil from "./Accueil.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const membre = { id: "m1", nom: "Camille Martin", role: "admin" };

describe("Accueil", () => {
  it("affiche le titre du jour, les chiffres et les priorités", async () => {
    const supabase = fauxSupabase({
      rpc: { espace_synthese: { vehicules: 3, alertes_ouvertes: 1, nouvelles: 1, levees_mois: 0, papiers: { manquante: 2 }, dernier_passage: "2026-12-13T03:42:00+01:00" } },
      tables: { alertes: [{ id: "a", type: "vole", etape: "nouvelle", vehicule: { id: "v", plaque: "GA-123-AB" }, responsable: null }] },
    });
    render(<Accueil contexte={{ supabase, espaceId: "e1", membre }} />);
    expect(await screen.findByText("1 alerte à traiter")).toBeInTheDocument();
    expect(screen.getByText("Bonjour Camille")).toBeInTheDocument();
    expect(screen.getByText(/13\/12 à 3 h 42/)).toBeInTheDocument();
    expect(screen.getByText("GA-123-AB")).toBeInTheDocument();
  });
  it("montre l'erreur si la base ne répond pas", async () => {
    const supabase = fauxSupabase({ erreurs: { espace_synthese: { message: "base injoignable" } } });
    render(<Accueil contexte={{ supabase, espaceId: "e1", membre }} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("base injoignable");
  });
});
