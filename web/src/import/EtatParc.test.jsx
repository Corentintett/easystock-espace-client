import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EtatParc from "./EtatParc.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("EtatParc", () => {
  it("compte les papiers et liste ceux à reprendre", async () => {
    const sb = fauxSupabase({ rpc: { espace_synthese: { papiers: { prete: 12333, manquante: 92 } } }, tables: { vehicules: [{ id: "v", plaque: "HF-230-LP", carte_grise_etat: "manquante" }] } });
    render(<EtatParc supabase={sb} espaceId="e1" peutDeposer />);
    expect(await screen.findByText("Prêts : 12 333")).toBeInTheDocument();
    expect(screen.getByText("HF-230-LP")).toBeInTheDocument();
  });
  it("montre l'erreur de la base", async () => {
    render(<EtatParc supabase={fauxSupabase({ erreurs: { espace_synthese: { message: "panne" } } })} espaceId="e1" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});
