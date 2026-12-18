import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Photo from "./Photo.jsx";

it("ouvre la photo en grand et donne l'heure de dépôt seule si l'heure de prise manque", () => {
  render(<Photo photo={{ vue: "emplacement", url: "https://signe/x.jpg", deposee_le: "2026-12-18T09:12:00Z", prise_le: null }} />);
  expect(screen.getByRole("link")).toHaveAttribute("href", "https://signe/x.jpg");
  expect(screen.getByText("Emplacement")).toBeInTheDocument();
  expect(screen.queryByText(/prise à/)).toBeNull();
});
