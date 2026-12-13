import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Dossiers from "./Dossiers.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const alerte = { id: "1", type: "vole", etape: "nouvelle", ouverte_le: "2026-12-13T03:00:00+01:00", levee_le: null, responsable: null, vehicule: { id: "v", plaque: "GA-123-AB" } };

describe("Dossiers", () => {
  it("montre l'erreur de la base", async () => {
    const { fauxSupabase: f } = await import("../test/fauxSupabase.js");
    render(<Dossiers contexte={{ supabase: f({ erreurs: { alertes: { message: "panne" } } }), espaceId: "e1" }} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
  it("range les alertes en colonnes et fait le bilan", async () => {
    render(<Dossiers contexte={{ supabase: fauxSupabase({ tables: { alertes: [alerte] } }), espaceId: "e1" }} maintenant={new Date("2026-12-13T09:00:00+01:00")} />);
    expect(await screen.findByText("GA-123-AB")).toHaveTextContent("GA-123-AB");
    expect(screen.getByText("Prévenir l'assureur et les forces de l'ordre")).toBeInTheDocument();
  });
});
