import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Documents from "./Documents.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const contrat = { id: "d1", type: "contrat", titre: "Contrat 2026-004 signé", date_document: "2026-12-18", chemin: "e1/documents/c.pdf" };
const contexte = (membre, sb) => ({ supabase: sb, espaceId: "e1", membre });

describe("Documents", () => {
  it("liste les documents d'un admin de tout l'espace", async () => {
    render(<Documents contexte={contexte({ role: "admin", perimetre: null }, fauxSupabase({ tables: { documents: [contrat] } }))} />);
    expect(await screen.findByText("Contrat 2026-004 signé")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Documents (1)" })).toBeInTheDocument();
  });
  it("ouvre le PDF par un lien signé", async () => {
    const ouvrir = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Documents contexte={contexte({ role: "admin" }, fauxSupabase({ tables: { documents: [contrat] } }))} />);
    fireEvent.click(await screen.findByText("Télécharger le PDF"));
    await waitFor(() => expect(ouvrir).toHaveBeenCalledWith("https://signe/e1/documents/c.pdf", "_blank", "noopener"));
    ouvrir.mockRestore();
  });
  it("refuse la page à un admin limité à une agence", () => {
    render(<Documents contexte={contexte({ role: "admin", perimetre: "Nord" }, fauxSupabase())} />);
    expect(screen.getByRole("alert")).toHaveTextContent("réservés aux admins");
  });
  it("montre une erreur de lecture", async () => {
    render(<Documents contexte={contexte({ role: "admin" }, fauxSupabase({ erreurs: { documents: { message: "panne" } } }))} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});
