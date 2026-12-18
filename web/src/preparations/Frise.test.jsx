import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Frise from "./Frise.jsx";

it("date chaque étape franchie", () => {
  render(<Frise preparation={{ statut: "planifiee", demandee_le: "2026-12-17T08:00:00Z", planifiee_le: "2026-12-19" }} />);
  expect(screen.getByText("17/12/2026 à 9 h 00")).toBeInTheDocument();
  expect(screen.getByText("19/12/2026")).toBeInTheDocument();
  expect(screen.queryByText("Commencée")).toBeNull();
});
