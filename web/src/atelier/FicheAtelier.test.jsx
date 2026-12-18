import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import FicheAtelier from "./FicheAtelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("FicheAtelier", () => {
  it("lit la préparation demandée", async () => {
    const sb = fauxSupabase({ tables: { preparations: [{ id: "p1", plaque: "GA-123-AB", type: "accueil_remise", statut: "demandee", souhaitee_le: "2026-12-19", lieu: "Flins" }] } });
    render(<FicheAtelier supabase={sb} id="p1" />);
    expect(await screen.findByRole("heading", { name: "GA-123-AB" })).toBeInTheDocument();
  });
  it("montre une erreur de lecture", async () => {
    render(<FicheAtelier supabase={fauxSupabase({ erreurs: { preparations: { message: "panne" } } })} id="p1" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});
