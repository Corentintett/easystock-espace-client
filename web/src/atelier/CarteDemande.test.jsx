import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CarteDemande from "./CarteDemande.jsx";

it("résume la demande et ouvre sa fiche", () => {
  render(<CarteDemande preparation={{ id: "p1", plaque: "GA-123-AB", statut: "planifiee", espace: { nom: "MondayCar" }, type: "preparation_complete",
    souhaitee_le: "2026-12-19", planifiee_le: "2026-12-20", lieu: "Flins" }} />);
  expect(screen.getByRole("link")).toHaveAttribute("href", "#/atelier-preparation/p1");
  expect(screen.getByText("Passage le 20/12/2026 · Flins")).toBeInTheDocument();
  expect(screen.getByText("MondayCar · Préparation complète")).toBeInTheDocument();
});
