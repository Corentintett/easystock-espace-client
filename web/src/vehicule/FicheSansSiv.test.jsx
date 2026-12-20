import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import FicheSansSiv from "./FicheSansSiv.jsx";

const vehicule = { id: "v1", plaque: "FX-482-KL", modele: "Clio", client: "Rivière", agence: null, date_premiere_immatriculation: "2024-03-02", carte_grise_etat: "manquante" };

describe("FicheSansSiv", () => {
  it("montre le véhicule sans rien du contrôle SIV", () => {
    render(<FicheSansSiv vehicule={vehicule} />);
    expect(screen.getByRole("heading", { level: 1, name: "FX-482-KL" })).toBeInTheDocument();
    expect(screen.getByText("Rivière")).toBeInTheDocument();
    expect(screen.getByText("02/03/2024")).toBeInTheDocument();
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.queryByText(/Carte grise manquante|Ce que dit le SIV|prochain/i)).toBeNull();
  });
  it("renvoie vers l'offre du contrôle des cartes grises", () => {
    render(<FicheSansSiv vehicule={vehicule} />);
    expect(screen.getByRole("link", { name: "Découvrir l'offre" })).toHaveAttribute("href", "#/offre-controle");
  });
  it("dit quand le véhicule est sorti du parc", () => {
    render(<FicheSansSiv vehicule={{ ...vehicule, sorti_le: "2026-12-01" }} />);
    expect(screen.getByText("01/12/2026")).toBeInTheDocument();
  });
});
