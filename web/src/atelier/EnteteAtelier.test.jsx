import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import EnteteAtelier from "./EnteteAtelier.jsx";

it("marque la page active et déconnecte", () => {
  const onDeconnexion = vi.fn();
  render(<EnteteAtelier operateur={{ nom: "Corentin" }} page="atelier-preparation" onDeconnexion={onDeconnexion} />);
  expect(screen.getByText("Demandes")).toHaveClass("actif");
  expect(screen.getByText("Factures")).toHaveAttribute("href", "#/atelier-factures");
  expect(screen.getByText("Documents")).toHaveAttribute("href", "#/atelier-documents");
  expect(screen.getByText("Mot de passe")).toHaveAttribute("href", "#/mot-de-passe");
  fireEvent.click(screen.getByText("Se déconnecter"));
  expect(onDeconnexion).toHaveBeenCalled();
});
