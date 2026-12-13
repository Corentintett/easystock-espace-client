import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import SituationSiv from "./SituationSiv.jsx";

const controles = [
  { id: "2", controle_le: "2026-12-13T03:08:00+01:00", titulaire: "Particulier", certificat_chemin: "e/v/c.pdf" },
  { id: "1", controle_le: "2026-11-12T03:08:00+01:00", titulaire: "Loueur Démo SAS" },
];

describe("SituationSiv", () => {
  it("compare avant/maintenant et ouvre certificat et scan", () => {
    const onFichier = vi.fn();
    render(<SituationSiv vehicule={{ carte_grise_chemin: "e/v/cg.pdf" }} controles={controles} onFichier={onFichier} />);
    expect(screen.getByText("Particulier")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Dernier certificat (PDF)"));
    fireEvent.click(screen.getByText("Carte grise déposée (scan)"));
    expect(onFichier.mock.calls).toEqual([["certificats", "e/v/c.pdf"], ["cartes-grises", "e/v/cg.pdf"]]);
  });
  it("dit quand rien n'est encore contrôlé", () => {
    render(<SituationSiv vehicule={{}} controles={[]} onFichier={vi.fn()} />);
    expect(screen.getByText(/Pas encore contrôlé/)).toBeInTheDocument();
  });
});
