import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import RetourMotDePasse from "./RetourMotDePasse.jsx";

it("dit la réussite, l'erreur, ou rien", () => {
  const { rerender, container } = render(<RetourMotDePasse etat={{ statut: "repos" }} />);
  expect(container).toBeEmptyDOMElement();
  rerender(<RetourMotDePasse etat={{ statut: "fait" }} />);
  expect(screen.getByRole("status")).toHaveTextContent("Mot de passe enregistré");
  rerender(<RetourMotDePasse etat={{ statut: "erreur", erreur: new Error("trop court") }} />);
  expect(screen.getByRole("alert")).toHaveTextContent("trop court");
});
