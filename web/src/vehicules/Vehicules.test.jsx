import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Vehicules from "./Vehicules.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("Vehicules", () => {
  it("liste le parc et cherche par plaque", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v", plaque: "HB-907-TR", carte_grise_etat: "prete" }] } });
    render(<Vehicules contexte={{ supabase: sb, espaceId: "e1" }} />);
    expect(await screen.findByText("HB-907-TR")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Rechercher une plaque"), { target: { value: "hb" } });
    await screen.findByText("HB-907-TR");
    expect(sb.appels.at(-1).chaine.appels).toContainEqual(["ilike", "plaque", "%HB%"]);
  });
});
