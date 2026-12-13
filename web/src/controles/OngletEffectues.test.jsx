import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import OngletEffectues from "./OngletEffectues.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("OngletEffectues", () => {
  it("affiche l'erreur de la base", async () => {
    render(<OngletEffectues supabase={fauxSupabase({ erreurs: { controles: { message: "panne" } } })} espaceId="e1" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
  it("dit quand aucun contrôle ne correspond", async () => {
    render(<OngletEffectues supabase={fauxSupabase()} espaceId="e1" />);
    expect(await screen.findByText(/Aucun contrôle/)).toBeInTheDocument();
  });
});
