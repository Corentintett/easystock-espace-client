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

it("ouvre la première page permise quand l'espace n'a pas le contrôle SIV", async () => {
  window.location.hash = "#/";
  const membre = { id: "m", role: "gestionnaire", nom: "Léa", espace: { id: "e1", nom: "MondayCar", services: ["preparation"] } };
  render(<Cadre supabase={fauxSupabase()} membre={membre} />);
  expect(screen.getByRole("link", { name: "Préparations" })).toHaveClass("actif");
  expect(screen.queryByRole("link", { name: "Accueil" })).toBeNull();
});
