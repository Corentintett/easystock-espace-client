import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import FacturesLiees from "./FacturesLiees.jsx";

describe("FacturesLiees", () => {
  it("renvoie vers la facture de la préparation", () => {
    render(<FacturesLiees factures={[{ id: "f1", numero: "F-2026-001", statut: "a_payer" }]} />);
    expect(screen.getByRole("link", { name: "Facture F-2026-001" })).toHaveAttribute("href", "#/factures");
    expect(screen.getByText("À payer")).toBeInTheDocument();
  });
  it("ne montre rien sans facture", () => {
    const { container } = render(<FacturesLiees factures={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
