import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Journal from "./Journal.jsx";

describe("Journal", () => {
  it("met les notes les plus récentes en premier", () => {
    render(<Journal notes={[
      { id: "1", auteur: "Veille", texte: "Alerte ouverte", cree_le: "2026-12-13T03:08:00+01:00" },
      { id: "2", auteur: "Julien R.", texte: "Client appelé", cree_le: "2026-12-13T09:14:00+01:00" },
    ]} />);
    const textes = screen.getAllByText(/Alerte ouverte|Client appelé/).map((e) => e.textContent);
    expect(textes).toEqual(["Client appelé", "Alerte ouverte"]);
  });
  it("dit quand il n'y a aucune note", () => {
    render(<Journal notes={[]} />);
    expect(screen.getByText(/Aucune note/)).toBeInTheDocument();
  });
});
