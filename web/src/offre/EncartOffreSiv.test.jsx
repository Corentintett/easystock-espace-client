import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EncartOffreSiv from "./EncartOffreSiv.jsx";

describe("EncartOffreSiv", () => {
  it("renvoie vers la page de l'offre", () => {
    render(<EncartOffreSiv />);
    expect(screen.getByRole("heading", { name: "Les cartes grises" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Découvrir l'offre" })).toHaveAttribute("href", "#/offre-controle");
  });
});
