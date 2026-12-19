import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TableDocuments from "./TableDocuments.jsx";

const d = { id: "d1", type: "contrat", titre: "Contrat", date_document: "2026-12-18", chemin: "c", espace: { nom: "Mondaycar" } };

describe("TableDocuments", () => {
  it("met une ligne par document", () => {
    render(<TableDocuments documents={[d, { ...d, id: "d2" }]} onTelecharger={vi.fn()} />);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    expect(screen.queryByText("Mondaycar")).not.toBeInTheDocument();
  });
  it("ajoute la colonne de l'espace pour l'atelier", () => {
    render(<TableDocuments documents={[d]} onTelecharger={vi.fn()} avecEspace />);
    expect(screen.getByRole("columnheader", { name: "Client" })).toBeInTheDocument();
    expect(screen.getByText("Mondaycar")).toBeInTheDocument();
  });
  it("dit qu'il n'y a pas encore de document", () => {
    render(<TableDocuments documents={[]} onTelecharger={vi.fn()} />);
    expect(screen.getByText("Aucun document pour l'instant.")).toBeInTheDocument();
  });
});
