import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CoordonneesVirement from "./CoordonneesVirement.jsx";

it("donne l'IBAN, le BIC et la référence à indiquer", () => {
  render(<CoordonneesVirement />);
  expect(screen.getByRole("heading", { name: "Payer par virement" })).toBeInTheDocument();
  expect(screen.getByText("FR76 3006 6102 2800 0203 0640 294")).toBeInTheDocument();
  expect(screen.getByText("CMCIFRPP")).toBeInTheDocument();
  expect(screen.getByText(/numéro de facture/)).toBeInTheDocument();
});
