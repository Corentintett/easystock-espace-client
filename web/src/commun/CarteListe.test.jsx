import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CarteListe from "./CarteListe.jsx";

describe("CarteListe", () => {
  it("affiche ses lignes et son lien", () => {
    render(<CarteListe titre="Papiers" lignes={[{ libelle: "Absente", nombre: "92" }]} lienHref="#/import" lienTexte="Déposer" />);
    expect(screen.getByText("92")).toBeInTheDocument();
    expect(screen.getByText("Déposer")).toHaveAttribute("href", "#/import");
  });
  it("tient sans texte ni lien", () => {
    render(<CarteListe titre="Vide" lignes={[]} />);
    expect(screen.queryByRole("link")).toBeNull();
  });
});
