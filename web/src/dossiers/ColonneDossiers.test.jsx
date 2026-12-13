import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ColonneDossiers from "./ColonneDossiers.jsx";

const levee = { id: "1", type: "vole", etape: "levee", ouverte_le: "2026-12-03T03:00:00+01:00", levee_le: "2026-12-09T10:00:00+01:00", vehicule: { id: "v", plaque: "GL-402-CC" } };

describe("ColonneDossiers", () => {
  it("montre une alerte levée en vert avec son délai", () => {
    render(<ColonneDossiers colonne={{ etape: "levee", libelle: "Levées", alertes: [levee] }} />);
    expect(screen.getByText("Levée confirmée")).toHaveClass("ton-vert");
    expect(screen.getByText("levée le 09/12 · 6 j")).toBeInTheDocument();
  });
  it("dit quand la colonne est vide", () => {
    render(<ColonneDossiers colonne={{ etape: "en_cours", libelle: "En cours", alertes: [] }} />);
    expect(screen.getByText("Aucun dossier")).toBeInTheDocument();
  });
});
