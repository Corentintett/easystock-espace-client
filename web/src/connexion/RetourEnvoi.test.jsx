import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import RetourEnvoi from "./RetourEnvoi.jsx";

describe("RetourEnvoi", () => {
  it("confirme l'envoi", () => {
    render(<RetourEnvoi etat={{ statut: "envoye", email: "a@b.fr" }} />);
    expect(screen.getByRole("status")).toHaveTextContent("a@b.fr");
  });
  it("montre l'erreur", () => {
    render(<RetourEnvoi etat={{ statut: "erreur", erreur: new Error("trop de demandes") }} />);
    expect(screen.getByRole("alert")).toHaveTextContent("trop de demandes");
  });
  it("ne dit rien pendant la saisie", () => {
    const { container } = render(<RetourEnvoi etat={{ statut: "saisie" }} />);
    expect(container).toBeEmptyDOMElement();
  });
});
