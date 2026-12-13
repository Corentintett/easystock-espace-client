import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import AvancementDepot from "./AvancementDepot.jsx";

describe("AvancementDepot", () => {
  it("montre la progression de l'envoi", () => {
    render(<AvancementDepot etat={{ statut: "envoi", fait: 3, total: 10 }} />);
    expect(screen.getByText("3 / 10")).toBeInTheDocument();
  });
  it("résume la fin avec les problèmes, limités à huit", () => {
    const refuses = Array.from({ length: 10 }, (_, i) => ({ nom: `f${i}.pdf`, raison: "aucune plaque" }));
    render(<AvancementDepot etat={{ statut: "fini", deposes: 2, refuses, echecs: [] }} />);
    expect(screen.getByText(/2 cartes grises déposée/)).toBeInTheDocument();
    expect(screen.getByText("… et 2 autres")).toBeInTheDocument();
  });
  it("n'affiche rien avant le dépôt", () => {
    const { container } = render(<AvancementDepot etat={{ statut: "attente" }} />);
    expect(container).toBeEmptyDOMElement();
  });
});
