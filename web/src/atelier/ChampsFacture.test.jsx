import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ChampsFacture from "./ChampsFacture.jsx";
import { factureVide } from "./useDepotFacture.js";

it("propose les espaces et transmet les saisies", () => {
  const changer = vi.fn(() => vi.fn());
  const choisirFichier = vi.fn();
  render(<ChampsFacture espaces={[{ id: "e1", nom: "MondayCar" }]} saisie={factureVide()} changer={changer} choisirFichier={choisirFichier} />);
  expect(screen.getByRole("option", { name: "MondayCar" })).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [new File(["x"], "f.pdf")] } });
  expect(choisirFichier).toHaveBeenCalled();
  expect(changer).toHaveBeenCalledWith("montantTtc");
});
