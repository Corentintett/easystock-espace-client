import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Preparation from "./Preparation.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("Preparation", () => {
  it("lit et affiche le rapport demandé", async () => {
    const sb = fauxSupabase({ tables: { preparations: [{ id: "p1", plaque: "GA-123-AB", type: "preparation_complete", statut: "planifiee",
      lieu: "Flins", souhaitee_le: "2026-12-19", planifiee_le: "2026-12-19", demandee_le: "2026-12-17T08:00:00Z" }] } });
    render(<Preparation contexte={{ supabase: sb, espaceId: "e1", membre: { role: "lecture" } }} id="p1" />);
    expect(await screen.findByRole("heading", { name: "GA-123-AB" })).toBeInTheDocument();
    expect(screen.getByText("Passage prévu le 19/12/2026")).toBeInTheDocument();
  });
  it("montre une préparation introuvable", async () => {
    const sb = fauxSupabase({ erreurs: { preparations: { code: "PGRST116", message: "Préparation introuvable" } } });
    render(<Preparation contexte={{ supabase: sb, espaceId: "e1", membre: { role: "admin" } }} id="p9" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("introuvable");
  });
});
