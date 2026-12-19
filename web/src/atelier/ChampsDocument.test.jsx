import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ChampsDocument from "./ChampsDocument.jsx";
import { documentVide } from "./useDepotDocument.js";

describe("ChampsDocument", () => {
  it("propose les espaces et la liste fixe des types", () => {
    const changer = vi.fn(() => vi.fn());
    render(<ChampsDocument espaces={[{ id: "e1", nom: "Mondaycar" }]} saisie={documentVide()} changer={changer} choisirFichier={vi.fn()} />);
    expect(screen.getByRole("option", { name: "Mondaycar" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "PV de remise de clés" })).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(8);
    expect(changer).toHaveBeenCalledWith("type");
  });
  it("transmet le PDF choisi", () => {
    const choisirFichier = vi.fn();
    render(<ChampsDocument espaces={[]} saisie={documentVide()} changer={() => vi.fn()} choisirFichier={choisirFichier} />);
    fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [new File(["%PDF"], "c.pdf")] } });
    expect(choisirFichier).toHaveBeenCalled();
  });
});
