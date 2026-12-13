import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Logo from "./Logo.jsx";

it("affiche le nom EasyStock", () => {
  render(<Logo />);
  expect(screen.getByText("EasyStock")).toBeInTheDocument();
});
