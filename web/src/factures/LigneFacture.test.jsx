import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import LigneFacture from "./LigneFacture.jsx";

const facture = { id: "f1", numero: "F-2026-001", emise_le: "2026-12-18", montant_ht: "100.00", montant_ttc: "120.00", statut: "payee",
  payee_le: "2026-12-20", chemin: "e1/factures/f.pdf", preparations: [{ preparation_id: "p1" }] };
const dansUnTableau = (ligne) => render(<table><tbody>{ligne}</tbody></table>);

describe("LigneFacture", () => {
  it("montre montants, statut et préparations facturées", () => {
    dansUnTableau(<LigneFacture facture={facture} onTelecharger={vi.fn()} />);
    expect(screen.getByText("120,00 €")).toBeInTheDocument();
    expect(screen.getByText("le 20/12/2026")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Préparation 1/ })).toHaveAttribute("href", "#/preparation/p1");
  });
  it("télécharge le PDF", () => {
    const onTelecharger = vi.fn();
    dansUnTableau(<LigneFacture facture={{ ...facture, preparations: undefined }} onTelecharger={onTelecharger} />);
    fireEvent.click(screen.getByText("Télécharger le PDF"));
    expect(onTelecharger).toHaveBeenCalledWith("e1/factures/f.pdf");
  });
});
