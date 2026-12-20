import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Logo from "./Logo.jsx";

it("affiche le nom EasyStock, Easy fin et Stock gras", () => {
  render(<Logo />);
  expect(screen.getByLabelText("EasyStock")).toBeInTheDocument();
  expect(screen.getByText("Stock").tagName).toBe("B");
});

it("dessine le pictogramme : deux barres noires et une barre rouille inclinée", () => {
  const { container } = render(<Logo />);
  const barres = container.querySelectorAll("svg rect");
  expect(barres).toHaveLength(3);
  expect(barres[2].getAttribute("fill")).toBe("#9d3b27");
  expect(barres[2].getAttribute("transform")).toMatch(/rotate\(15/);
});
