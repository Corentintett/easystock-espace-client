import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import EnteteRapport from "./EnteteRapport.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const p = { id: "p1", plaque: "GA-123-AB", modele: "Peugeot 2008", type: "accueil_remise", statut: "demandee", lieu: "Flins", souhaitee_le: "2026-12-19", commentaire: "Clé à l'accueil" };

describe("EnteteRapport", () => {
  it("présente la demande et l'annule", async () => {
    const sb = fauxSupabase();
    const onAnnule = vi.fn();
    render(<EnteteRapport supabase={sb} preparation={p} peutAnnuler onAnnule={onAnnule} />);
    expect(screen.getByRole("heading", { name: "GA-123-AB" })).toBeInTheDocument();
    expect(screen.getByText("Peugeot 2008 · Flins · voulue le 19/12/2026")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Annuler la demande"));
    await waitFor(() => expect(onAnnule).toHaveBeenCalled());
    expect(sb.appels[0].rpc).toBe("preparation_annuler");
  });
  it("ne propose pas l'annulation quand elle n'est plus possible", () => {
    render(<EnteteRapport supabase={fauxSupabase()} preparation={p} peutAnnuler={false} onAnnule={vi.fn()} />);
    expect(screen.queryByText("Annuler la demande")).toBeNull();
  });
  it("montre un refus d'annulation", async () => {
    const sb = fauxSupabase({ erreurs: { preparation_annuler: { code: "22023", message: "Seule une demande pas encore planifiée peut être annulée" } } });
    render(<EnteteRapport supabase={sb} preparation={p} peutAnnuler onAnnule={vi.fn()} />);
    fireEvent.click(screen.getByText("Annuler la demande"));
    expect(await screen.findByRole("alert")).toHaveTextContent("pas encore planifiée");
  });
});
