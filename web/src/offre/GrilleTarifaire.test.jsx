import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import GrilleTarifaire from "./GrilleTarifaire.jsx";

describe("GrilleTarifaire", () => {
  it("affiche les paliers en € HT par véhicule et par mois", () => {
    render(<GrilleTarifaire />);
    const lignes = screen.getAllByRole("row").slice(1).map((l) => within(l).getAllByRole("cell").map((c) => c.textContent));
    expect(lignes).toEqual([
      ["1 à 100 véhicules", "2,00 €"], ["101 à 500", "1,50 €"], ["501 à 2 000", "1,00 €"], ["plus de 2 000", "sur devis"],
    ]);
  });
  it("donne les conditions et ce qui est inclus", () => {
    render(<GrilleTarifaire />);
    expect(screen.getByText(/minimum de 49,00 € HT par mois/i)).toBeInTheDocument();
    expect(screen.getByText(/Engagement de 6 mois/)).toBeInTheDocument();
    expect(screen.getByText(/2,00 € HT le certificat/)).toBeInTheDocument();
    expect(screen.getByText("Certificats archivés")).toBeInTheDocument();
  });
});
