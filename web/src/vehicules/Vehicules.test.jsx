import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Vehicules from "./Vehicules.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("Vehicules", () => {
  it("liste le parc et cherche par plaque", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v", plaque: "HB-907-TR", carte_grise_etat: "prete" }] } });
    render(<Vehicules contexte={{ supabase: sb, espaceId: "e1" }} />);
    expect(await screen.findByText("HB-907-TR")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Votre parc surveillé" })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Rechercher une plaque"), { target: { value: "hb" } });
    await screen.findByText("HB-907-TR");
    expect(sb.appels.at(-1).chaine.appels).toContainEqual(["ilike", "plaque", "%HB%"]);
  });
  it("parle du parc surveillé seulement avec le contrôle SIV", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v", plaque: "HB-907-TR", carte_grise_etat: "prete" }] } });
    const membre = { espace: { services: ["preparation"] } };
    render(<Vehicules contexte={{ supabase: sb, espaceId: "e1", membre }} />);
    expect(screen.getByRole("heading", { level: 1, name: "Votre parc" })).toBeInTheDocument();
    await screen.findByText("HB-907-TR");
    expect(screen.queryByRole("columnheader", { name: "Carte grise" })).toBeNull();
  });
});
