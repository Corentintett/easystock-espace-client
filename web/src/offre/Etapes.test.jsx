import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Etapes from "./Etapes.jsx";

describe("Etapes", () => {
  it("déroule le fonctionnement en quatre étapes, dans l'ordre", () => {
    render(<Etapes />);
    const etapes = screen.getAllByRole("listitem").map((li) => li.textContent);
    expect(etapes).toHaveLength(4);
    expect(etapes[0]).toMatch(/carte grise est lue/);
    expect(etapes[1]).toMatch(/chaque nuit/);
    expect(etapes[2]).toMatch(/le matin/);
    expect(etapes[3]).toMatch(/récapitulatif chaque semaine/);
  });
});
