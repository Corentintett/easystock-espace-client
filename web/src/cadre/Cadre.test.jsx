import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Cadre from "./Cadre.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

it("affiche le menu et la page de la route", async () => {
  window.location.hash = "#/vehicules";
  const membre = { id: "m", role: "admin", nom: "Camille", espace: { id: "e1", nom: "Loueur Démo SAS" } };
  render(<Cadre supabase={fauxSupabase()} membre={membre} />);
  expect(screen.getByRole("link", { name: "Véhicules" })).toHaveClass("actif");
  expect(await screen.findByText("Votre parc surveillé")).toBeInTheDocument();
});
