import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ResultatEstimation from "./ResultatEstimation.jsx";

describe("ResultatEstimation", () => {
  it("invite à saisir quand le champ est vide", () => {
    render(<ResultatEstimation estimation={{ etat: "vide" }} />);
    expect(screen.getByText(/Saisissez le nombre/)).toBeInTheDocument();
  });
  it("donne le détail du calcul", () => {
    render(<ResultatEstimation estimation={{ etat: "prix", nombre: 101, montant: 151.5, prixUnitaire: 1.5, minimum: false }} />);
    expect(screen.getByText("151,50 € HT par mois")).toBeInTheDocument();
    expect(screen.getByText("101 véhicules × 1,50 € HT.")).toBeInTheDocument();
  });
  it("affiche une erreur visible pour une saisie invalide", () => {
    render(<ResultatEstimation estimation={{ etat: "invalide" }} />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});
