import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import HistoriqueControles from "./HistoriqueControles.jsx";

describe("HistoriqueControles", () => {
  it("liste les contrôles avec leur résultat", () => {
    render(<HistoriqueControles controles={[{ id: "1", controle_le: "2026-12-13T03:08:00+01:00", resultat: "titulaire_change" }]} />);
    expect(screen.getByText("Titulaire changé")).toBeInTheDocument();
    expect(screen.getByText("13/12")).toBeInTheDocument();
  });
  it("dit quand il n'y en a aucun", () => {
    render(<HistoriqueControles controles={[]} />);
    expect(screen.getByText(/Aucun contrôle/)).toBeInTheDocument();
  });
});
