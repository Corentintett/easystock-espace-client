import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Vitrine from "./Vitrine.jsx";

it("présente le service", () => {
  render(<Vitrine />);
  expect(screen.getByRole("heading", { name: "Votre parc, surveillé 24 h/24." })).toBeInTheDocument();
});
