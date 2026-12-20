import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Detections from "./Detections.jsx";

describe("Detections", () => {
  it("présente les quatre familles d'alertes", () => {
    render(<Detections />);
    for (const titre of ["Vol", "Gages et oppositions", "Véhicule endommagé", "Immobilisation"]) {
      expect(screen.getByRole("heading", { name: titre })).toBeInTheDocument();
    }
    expect(screen.getByText(/déclaration valant saisie/)).toBeInTheDocument();
    expect(screen.getByText(/procédure VE/)).toBeInTheDocument();
  });
});
