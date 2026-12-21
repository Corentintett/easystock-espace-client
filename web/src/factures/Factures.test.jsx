import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Factures from "./Factures.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const facture = { id: "f1", numero: "F-2026-001", emise_le: "2026-12-18", montant_ht: 100, montant_ttc: 120, statut: "a_payer", chemin: "e1/factures/f.pdf" };
const contexte = (membre, sb) => ({ supabase: sb, espaceId: "e1", membre });

describe("Factures", () => {
  it("liste les factures et le reste à payer d'un admin de tout l'espace", async () => {
    render(<Factures contexte={contexte({ role: "admin", perimetre: null }, fauxSupabase({ tables: { factures: [facture] } }))} />);
    expect(await screen.findByText("F-2026-001")).toBeInTheDocument();
    expect(screen.getByText("Reste à payer : 120,00 € TTC")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Payer par virement" })).toBeInTheDocument();
  });
  it("ouvre le PDF par un lien signé", async () => {
    const ouvrir = vi.spyOn(window, "open").mockReturnValue(null);
    render(<Factures contexte={contexte({ role: "admin" }, fauxSupabase({ tables: { factures: [facture] } }))} />);
    fireEvent.click(await screen.findByText("Télécharger le PDF"));
    await waitFor(() => expect(ouvrir).toHaveBeenCalledWith("https://signe/e1/factures/f.pdf", "_blank", "noopener"));
    ouvrir.mockRestore();
  });
  it("refuse la page à un admin limité à une agence", () => {
    render(<Factures contexte={contexte({ role: "admin", perimetre: "Nord" }, fauxSupabase())} />);
    expect(screen.getByRole("alert")).toHaveTextContent("réservées aux admins");
  });
  it("dit quand il n'y a pas encore de facture", async () => {
    render(<Factures contexte={contexte({ role: "admin" }, fauxSupabase({ tables: { factures: [] } }))} />);
    expect(await screen.findByText("Aucune facture pour l'instant.")).toBeInTheDocument();
  });
});
