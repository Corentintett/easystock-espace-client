import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Etat from "./Etat.jsx";

describe("Etat", () => {
  it("affiche le contenu une fois prêt", () => {
    render(<Etat etat={{ statut: "pret", donnees: 3 }}>{(n) => <p>{n} lignes</p>}</Etat>);
    expect(screen.getByText("3 lignes")).toBeInTheDocument();
  });
  it("annonce le chargement", () => {
    render(<Etat etat={{ statut: "chargement" }}>{() => null}</Etat>);
    expect(screen.getByRole("status")).toHaveTextContent("Chargement");
  });
  it("montre l'erreur et propose de réessayer", () => {
    const recharger = vi.fn();
    render(<Etat etat={{ statut: "erreur", erreur: new Error("réseau coupé"), recharger }}>{() => null}</Etat>);
    expect(screen.getByRole("alert")).toHaveTextContent("réseau coupé");
    fireEvent.click(screen.getByText("Réessayer"));
    expect(recharger).toHaveBeenCalled();
  });
});
