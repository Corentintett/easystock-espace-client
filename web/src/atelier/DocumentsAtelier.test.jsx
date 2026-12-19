import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import DocumentsAtelier from "./DocumentsAtelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("DocumentsAtelier", () => {
  it("propose le dépôt et liste les documents de tous les clients", async () => {
    const sb = fauxSupabase({ tables: { espaces: [{ id: "e1", nom: "Mondaycar" }],
      documents: [{ id: "d1", type: "contrat", titre: "Contrat signé", date_document: "2026-12-18", chemin: "c", espace: { nom: "Mondaycar" } }] } });
    render(<DocumentsAtelier supabase={sb} />);
    expect(await screen.findByText("Contrat signé")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tous les documents (1)" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Mondaycar" })).toBeInTheDocument();
  });
  it("montre une erreur de lecture", async () => {
    render(<DocumentsAtelier supabase={fauxSupabase({ erreurs: { documents: { message: "panne" } } })} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});
