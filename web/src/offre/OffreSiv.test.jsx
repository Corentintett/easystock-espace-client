import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import OffreSiv from "./OffreSiv.jsx";

const contexte = { membre: { role: "lecture", espace: { nom: "Mondaycar", services: ["preparation"] } } };

describe("OffreSiv", () => {
  it("présente l'offre, la preuve, les étapes, la grille et l'estimation", () => {
    render(<OffreSiv contexte={contexte} />);
    expect(screen.getByRole("heading", { level: 1, name: "Votre parc, surveillé 24 h/24" })).toBeInTheDocument();
    expect(screen.getByText(/Des milliers de cartes grises vérifiées chaque jour/)).toBeInTheDocument();
    expect(screen.getByText(/certificat du SIV daté/)).toBeInTheDocument();
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Je suis intéressé" }).getAttribute("href")).toContain("Mondaycar");
  });
});
