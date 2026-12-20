import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import EstimationParc from "./EstimationParc.jsx";

const saisir = (valeur) => fireEvent.change(screen.getByLabelText("Nombre de véhicules"), { target: { value: valeur } });
const bouton = () => screen.getByRole("link", { name: "Je suis intéressé" });

describe("EstimationParc", () => {
  it("affiche le prix mensuel du parc saisi et le met dans le mail", () => {
    render(<EstimationParc nomEspace="Mondaycar" />);
    saisir("300");
    expect(screen.getByText("450,00 € HT par mois")).toBeInTheDocument();
    expect(screen.getByText(/300 véhicules × 1,50 €/)).toBeInTheDocument();
    expect(decodeURIComponent(bouton().getAttribute("href"))).toContain("Mondaycar – 300 véhicules");
  });
  it("signale le minimum mensuel", () => {
    render(<EstimationParc nomEspace="Mondaycar" />);
    saisir("10");
    expect(screen.getByText("49,00 € HT par mois")).toBeInTheDocument();
    expect(screen.getByText(/minimum mensuel/i)).toBeInTheDocument();
  });
  it("renvoie à un devis au-delà de 2 000 véhicules", () => {
    render(<EstimationParc nomEspace="Mondaycar" />);
    saisir("3000");
    expect(screen.getByText("Sur devis")).toBeInTheDocument();
  });
  it("dit quoi corriger quand la saisie n'est pas un nombre entier", () => {
    render(<EstimationParc nomEspace="Mondaycar" />);
    saisir("2.5");
    expect(screen.getByRole("alert")).toHaveTextContent("nombre entier");
    expect(decodeURIComponent(bouton().getAttribute("href"))).not.toContain("véhicule");
  });
});
