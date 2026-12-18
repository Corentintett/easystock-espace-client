import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Aiguillage from "./Aiguillage.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const membre = { id: "m", role: "admin", nom: "Camille", espace: { id: "e1", nom: "MondayCar", services: ["preparation"] } };

describe("Aiguillage", () => {
  it("envoie un opérateur à l'atelier, même s'il est aussi membre", () => {
    window.location.hash = "#/";
    render(<Aiguillage supabase={fauxSupabase()} user={{}} membres={[membre]} operateur={{ nom: "Corentin" }} />);
    expect(screen.getByRole("navigation", { name: "Menu de l'atelier" })).toBeInTheDocument();
  });
  it("envoie un client à son espace", () => {
    render(<Aiguillage supabase={fauxSupabase()} user={{}} membres={[membre]} operateur={null} />);
    expect(screen.getByText("MondayCar")).toBeInTheDocument();
  });
  it("dit qu'une adresse n'a aucun espace", () => {
    render(<Aiguillage supabase={fauxSupabase()} user={{ email: "x@y.fr" }} membres={[]} operateur={null} />);
    expect(screen.getByText("Aucun espace pour cette adresse")).toBeInTheDocument();
  });
});
