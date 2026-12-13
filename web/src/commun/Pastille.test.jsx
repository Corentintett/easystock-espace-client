import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Pastille from "./Pastille.jsx";

describe("Pastille", () => {
  it("affiche le texte avec la couleur de son ton", () => {
    render(<Pastille ton="rouge">Véhicule volé</Pastille>);
    expect(screen.getByText("Véhicule volé")).toHaveClass("pastille", "ton-rouge");
  });
  it("prend le gris par défaut", () => {
    render(<Pastille>Sans ton</Pastille>);
    expect(screen.getByText("Sans ton")).toHaveClass("ton-gris");
  });
});
