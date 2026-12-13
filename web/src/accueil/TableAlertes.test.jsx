import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import TableAlertes from "./TableAlertes.jsx";

describe("TableAlertes", () => {
  it("met une ligne par alerte", () => {
    render(<TableAlertes alertes={[{ id: "1", type: "gage", etape: "en_cours", vehicule: { id: "v", plaque: "HB-907-TR" }, responsable: null }]} />);
    expect(screen.getByText("HB-907-TR")).toBeInTheDocument();
  });
  it("dit quand il n'y a rien", () => {
    render(<TableAlertes alertes={[]} />);
    expect(screen.getByText(/Aucune alerte ouverte/)).toBeInTheDocument();
  });
});
