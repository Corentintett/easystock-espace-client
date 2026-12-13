import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import BilanParType from "./BilanParType.jsx";

it("affiche une ligne par type avec son conseil", () => {
  render(<BilanParType bilan={[{ type: "gage", libelle: "Gage", ouverts: 2, leveesMois: 1, delaiMoyen: "21 j", conseil: "Mainlevée" }]} />);
  expect(screen.getByText("21 j")).toBeInTheDocument();
  expect(screen.getByText("Mainlevée")).toBeInTheDocument();
});
