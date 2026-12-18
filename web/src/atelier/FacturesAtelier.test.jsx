import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import FacturesAtelier from "./FacturesAtelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("FacturesAtelier", () => {
  it("propose le dépôt et liste toutes les factures avec le total à encaisser", async () => {
    const sb = fauxSupabase({ tables: { espaces: [{ id: "e1", nom: "MondayCar" }],
      factures: [{ id: "f1", numero: "F-1", espace: { nom: "MondayCar" }, emise_le: "2026-12-18", montant_ttc: 120, statut: "a_payer" }] } });
    render(<FacturesAtelier supabase={sb} />);
    expect(await screen.findByText("À encaisser : 120,00 € TTC")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "MondayCar" })).toBeInTheDocument();
  });
  it("montre une erreur de lecture", async () => {
    render(<FacturesAtelier supabase={fauxSupabase({ erreurs: { factures: { message: "panne" } } })} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});
