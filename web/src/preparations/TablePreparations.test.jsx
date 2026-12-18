import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import TablePreparations from "./TablePreparations.jsx";

describe("TablePreparations", () => {
  it("liste chaque demande avec son statut et le lien vers le rapport", () => {
    render(<TablePreparations preparations={[{ id: "p1", plaque: "GA-123-AB", type: "preparation_complete", souhaitee_le: "2026-12-19", lieu: "Flins", statut: "non_realisee" }]} />);
    expect(screen.getByRole("link", { name: "GA-123-AB" })).toHaveAttribute("href", "#/preparation/p1");
    expect(screen.getByText("Non réalisée")).toBeInTheDocument();
    expect(screen.getByText("19/12/2026")).toBeInTheDocument();
  });
  it("dit qu'il n'y a encore rien", () => {
    render(<TablePreparations preparations={[]} />);
    expect(screen.getByText("Aucune demande pour l'instant.")).toBeInTheDocument();
  });
});
