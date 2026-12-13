import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ChoixResponsable from "./ChoixResponsable.jsx";

it("propose l'équipe sauf la lecture seule", () => {
  const onChange = vi.fn();
  render(<ChoixResponsable valeur="" equipe={[{ id: "m1", nom: "Julien", role: "admin" }, { id: "m2", nom: "DAF", role: "lecture" }]} onChange={onChange} />);
  expect(screen.queryByText("DAF")).toBeNull();
  fireEvent.change(screen.getByLabelText("Responsable"), { target: { value: "m1" } });
  expect(onChange).toHaveBeenCalled();
});
