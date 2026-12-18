import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Preparations from "./Preparations.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const preparation = { id: "p1", plaque: "GA-123-AB", type: "preparation_complete", souhaitee_le: "2026-12-19", lieu: "Flins", statut: "demandee" };
const contexte = (role, sb) => ({ supabase: sb, espaceId: "e1", membre: { role } });

describe("Preparations", () => {
  it("montre le formulaire et les demandes à un gestionnaire", async () => {
    render(<Preparations contexte={contexte("gestionnaire", fauxSupabase({ tables: { preparations: [preparation] } }))} />);
    expect(await screen.findByRole("link", { name: "GA-123-AB" })).toBeInTheDocument();
    expect(screen.getByText("Demander une préparation")).toBeInTheDocument();
  });
  it("ne propose pas de demande à la lecture seule", async () => {
    render(<Preparations contexte={contexte("lecture", fauxSupabase({ tables: { preparations: [] } }))} />);
    expect(await screen.findByText("Aucune demande pour l'instant.")).toBeInTheDocument();
    expect(screen.queryByText("Demander une préparation")).toBeNull();
  });
  it("montre une erreur de lecture", async () => {
    render(<Preparations contexte={contexte("admin", fauxSupabase({ erreurs: { preparations: { message: "panne" } } }))} />);
    expect(await screen.findByText("panne")).toBeInTheDocument();
  });
});
