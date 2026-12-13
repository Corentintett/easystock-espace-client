import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import TableauPriorites from "./TableauPriorites.jsx";

const vehicule = { id: "v", plaque: "GA-123-AB" };
const alertes = [
  { id: "1", type: "vole", etape: "nouvelle", vehicule, responsable: null },
  { id: "2", type: "gage", etape: "en_cours", vehicule: { id: "w", plaque: "HB-907-TR" }, responsable: { id: "m1", nom: "Moi" } },
];

describe("TableauPriorites", () => {
  it("montre toutes les alertes ouvertes puis seulement les miennes", () => {
    render(<TableauPriorites alertes={alertes} membreId="m1" />);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    fireEvent.click(screen.getByText("Assignées à moi (1)"));
    expect(screen.queryByText("GA-123-AB")).toBeNull();
    expect(screen.getByText("HB-907-TR")).toBeInTheDocument();
  });
  it("dit quand il n'y a rien", () => {
    render(<TableauPriorites alertes={[]} membreId="m1" />);
    expect(screen.getByText(/Aucune alerte ouverte/)).toBeInTheDocument();
  });
});
