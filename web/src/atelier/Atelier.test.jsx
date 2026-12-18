import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Atelier from "./Atelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

it("ouvre la page de l'atelier donnée par l'ancre", async () => {
  window.location.hash = "#/atelier-factures";
  render(<Atelier supabase={fauxSupabase()} operateur={{ nom: "Corentin" }} />);
  expect(await screen.findByRole("heading", { name: "Factures" })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Factures" })).toHaveClass("actif");
});
