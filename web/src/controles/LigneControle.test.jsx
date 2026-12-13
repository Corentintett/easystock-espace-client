import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import LigneControle from "./LigneControle.jsx";

it("affiche la plaque, le résultat et un tiret sans certificat", () => {
  const controle = { id: "c", resultat: "en_regle", controle_le: "2026-12-13T03:05:00+01:00", titulaire: "Loueur", certificat_chemin: null, vehicule: { id: "v", plaque: "GM-221-QS", prochain_controle_le: null } };
  render(<table><tbody><LigneControle controle={controle} onCertificat={vi.fn()} /></tbody></table>);
  expect(screen.getByText("En règle")).toHaveClass("ton-vert");
  expect(screen.getByText("GM-221-QS").closest("a")).toHaveAttribute("href", "#/vehicule/v");
});
