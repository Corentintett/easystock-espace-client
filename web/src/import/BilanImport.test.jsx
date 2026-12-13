import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import BilanImport from "./BilanImport.jsx";

it("affiche les quatre compteurs de l'import", () => {
  render(<BilanImport bilan={{ ajoutes: 312, mis_a_jour: 12168, sortis: 87, refuses: 4 }} />);
  expect(screen.getByText("12 168")).toBeInTheDocument();
  expect(screen.getByText("87")).toBeInTheDocument();
});
