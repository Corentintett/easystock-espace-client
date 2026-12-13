import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import CarteStat from "./CarteStat.jsx";

describe("CarteStat", () => {
  it("affiche titre, valeur et détail", () => {
    render(<CarteStat titre="Alertes" valeur="23" detail="dont 8" />);
    expect(screen.getByText("23")).toHaveClass("chiffre");
    expect(screen.getByText("dont 8")).toBeInTheDocument();
  });
});
