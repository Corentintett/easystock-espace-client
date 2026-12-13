import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import TableVehicules from "./TableVehicules.jsx";

describe("TableVehicules", () => {
  it("signale un véhicule sorti du parc", () => {
    render(<TableVehicules vehicules={[{ id: "v", plaque: "X", carte_grise_etat: "prete", sorti_le: "2026-12-01" }]} />);
    expect(screen.getByText(/sorti du parc/)).toBeInTheDocument();
  });
  it("dit quand aucun véhicule ne correspond", () => {
    render(<TableVehicules vehicules={[]} />);
    expect(screen.getByText("Aucun véhicule trouvé.")).toBeInTheDocument();
  });
});
