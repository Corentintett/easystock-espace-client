import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import TableAVenir from "./TableAVenir.jsx";

describe("TableAVenir", () => {
  it("liste les véhicules à contrôler", () => {
    render(<TableAVenir vehicules={[{ id: "v", plaque: "HC-640-BN", client: null, prochain_controle_le: null, carte_grise_etat: "manquante" }]} />);
    expect(screen.getByText("à planifier")).toBeInTheDocument();
    expect(screen.getByText("Carte grise absente")).toBeInTheDocument();
  });
  it("invite à importer sur un parc vide", () => {
    render(<TableAVenir vehicules={[]} />);
    expect(screen.getByText(/Importez votre flotte/)).toBeInTheDocument();
  });
});
