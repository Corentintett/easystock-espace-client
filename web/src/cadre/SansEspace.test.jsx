import { expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import SansEspace from "./SansEspace.jsx";

it("explique qui contacter et permet de se déconnecter", () => {
  const onDeconnexion = vi.fn();
  render(<SansEspace email="inconnu@x.fr" onDeconnexion={onDeconnexion} />);
  expect(screen.getByRole("alert")).toHaveTextContent("inconnu@x.fr");
  fireEvent.click(screen.getByText("Se déconnecter"));
  expect(onDeconnexion).toHaveBeenCalled();
});
