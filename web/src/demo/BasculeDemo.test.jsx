import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import BasculeDemo from "./BasculeDemo.jsx";

it("propose l'autre vue de la démo", () => {
  const { rerender } = render(<BasculeDemo utilisateur="demo" />);
  expect(screen.getByRole("link")).toHaveAttribute("href", "?vue=atelier#/atelier");
  rerender(<BasculeDemo utilisateur="atelier" />);
  expect(screen.getByRole("link")).toHaveAttribute("href", "?");
});
