import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TableFactures from "./TableFactures.jsx";

describe("TableFactures", () => {
  it("met une ligne par facture", () => {
    const f = { id: "f1", numero: "F-1", emise_le: "2026-12-18", montant_ht: 1, montant_ttc: 1.2, statut: "a_payer", chemin: "c" };
    render(<TableFactures factures={[f, { ...f, id: "f2", numero: "F-2" }]} onTelecharger={vi.fn()} />);
    expect(screen.getAllByRole("row")).toHaveLength(3);
  });
  it("dit qu'il n'y a pas de facture", () => {
    render(<TableFactures factures={[]} onTelecharger={vi.fn()} />);
    expect(screen.getByText("Aucune facture pour l'instant.")).toBeInTheDocument();
  });
});
