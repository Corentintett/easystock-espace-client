import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ListeAtelier from "./ListeAtelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const p = (id, plaque, statut) => ({ id, plaque, statut, type: "preparation_complete", souhaitee_le: "2026-12-19", lieu: "Flins", espace: { nom: "MondayCar" } });

describe("ListeAtelier", () => {
  it("sépare ce qui reste à faire de ce qui est clos", async () => {
    const sb = fauxSupabase({ tables: { preparations: [p("1", "GA-123-AB", "demandee"), p("2", "HB-907-TR", "faite")] } });
    render(<ListeAtelier supabase={sb} operateur={{ nom: "Corentin" }} />);
    const aFaire = await screen.findByRole("region", { name: "À faire" });
    expect(within(aFaire).getByText("GA-123-AB")).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Closes récemment" })).getByText("HB-907-TR")).toBeInTheDocument();
  });
  it("dit quand il n'y a rien à faire", async () => {
    render(<ListeAtelier supabase={fauxSupabase()} operateur={{ nom: "Corentin" }} />);
    expect(await screen.findByText("Rien à faire pour l'instant.")).toBeInTheDocument();
  });
});
