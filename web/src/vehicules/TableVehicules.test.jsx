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
  it("montre la carte grise avec le contrôle SIV, pas sans", () => {
    const v = [{ id: "v", plaque: "X", carte_grise_etat: "manquante" }];
    const { unmount } = render(<TableVehicules vehicules={v} />);
    expect(screen.getByRole("columnheader", { name: "Carte grise" })).toBeInTheDocument();
    unmount();
    render(<TableVehicules vehicules={v} avecSiv={false} />);
    expect(screen.queryByRole("columnheader", { name: "Carte grise" })).toBeNull();
    expect(screen.getAllByRole("cell")).toHaveLength(4);
  });
});
