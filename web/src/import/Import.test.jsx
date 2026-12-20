import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Import from "./Import.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const sb = () => fauxSupabase({
  rpc: { espace_synthese: { papiers: { prete: 10, manquante: 1, illisible: 2 } } },
  tables: { vehicules: [{ id: "v1", plaque: "HF-230-LP", carte_grise_etat: "manquante", carte_grise_chemin: null }] },
});

describe("Import", () => {
  it("montre les deux dépôts et l'état du parc", async () => {
    render(<Import contexte={{ supabase: sb(), espaceId: "e1", membre: { role: "admin" } }} />);
    expect(await screen.findByText("HF-230-LP")).toBeInTheDocument();
    expect(screen.getByText("À corriger : 2")).toBeInTheDocument();
    expect(screen.getByText("Déposer le fichier ici")).toBeInTheDocument();
    expect(screen.getByText("Déposer les cartes grises")).toBeInTheDocument();
    expect(screen.queryByText("Découvrir l'offre")).toBeNull();
    expect(screen.getByRole("heading", { level: 1, name: "Votre flotte et vos cartes grises" })).toBeInTheDocument();
  });
  it("dépose la carte grise d'une ligne", async () => {
    const supabase = sb();
    const { container } = render(<Import contexte={{ supabase, espaceId: "e1", membre: { role: "gestionnaire" } }} />);
    await screen.findByText("HF-230-LP");
    fireEvent.change(container.querySelector("tbody input[type=file]"), { target: { files: [{ name: "cg.pdf" }] } });
    await screen.findByText("HF-230-LP");
    await new Promise((r) => setTimeout(r, 0));
    expect(supabase.appels.some((a) => a.rpc === "carte_grise_deposer")).toBe(true);
  });
  it("tient quand toutes les cartes grises sont prêtes", async () => {
    render(<Import contexte={{ supabase: fauxSupabase({ rpc: { espace_synthese: {} } }), espaceId: "e1", membre: { role: "lecture" } }} />);
    expect(await screen.findByText("Toutes les cartes grises sont prêtes.")).toBeInTheDocument();
  });
  it("sans contrôle SIV, ne parle que de la flotte et renvoie vers l'offre", async () => {
    const membre = { role: "admin", espace: { nom: "Mondaycar", services: ["preparation"] } };
    render(<Import contexte={{ supabase: sb(), espaceId: "e1", membre }} />);
    expect(screen.getByRole("heading", { level: 1, name: "Votre flotte" })).toBeInTheDocument();
    expect(screen.queryByText(/passage de nuit/)).toBeNull();
    expect(screen.queryByText("Déposer les cartes grises")).toBeNull();
    expect(screen.getByRole("link", { name: "Découvrir l'offre" })).toHaveAttribute("href", "#/offre-controle");
    await new Promise((r) => setTimeout(r, 0));
    expect(screen.queryByText("État du parc")).toBeNull();
    expect(screen.queryByText("HF-230-LP")).toBeNull();
  });
});
