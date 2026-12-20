import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EnteteImport from "./EnteteImport.jsx";

describe("EnteteImport", () => {
  it("annonce les deux étapes avec le contrôle SIV", () => {
    render(<EnteteImport avecSiv />);
    expect(screen.getByRole("heading", { name: "Votre flotte et vos cartes grises" })).toBeInTheDocument();
    expect(screen.getByText(/prochain passage de nuit/)).toBeInTheDocument();
  });
  it("ne parle que de la flotte sans contrôle SIV", () => {
    render(<EnteteImport avecSiv={false} />);
    expect(screen.getByRole("heading", { name: "Votre flotte" })).toBeInTheDocument();
    expect(screen.queryByText(/carte grise/)).toBeNull();
  });
});
