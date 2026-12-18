import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Planification from "./Planification.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("Planification", () => {
  it("planifie une demande à la date voulue par défaut", async () => {
    const sb = fauxSupabase();
    const recharger = vi.fn();
    render(<Planification supabase={sb} preparation={{ id: "p1", statut: "demandee", souhaitee_le: "2026-12-19" }} recharger={recharger} />);
    expect(screen.queryByText("Commencer la préparation")).toBeNull();
    fireEvent.click(screen.getByText("Planifier"));
    await waitFor(() => expect(recharger).toHaveBeenCalled());
    expect(sb.appels[0].args).toEqual({ p_preparation: "p1", p_le: "2026-12-19" });
  });
  it("commence une préparation planifiée", async () => {
    const sb = fauxSupabase();
    render(<Planification supabase={sb} preparation={{ id: "p1", statut: "planifiee", planifiee_le: "2026-12-19" }} recharger={vi.fn()} />);
    fireEvent.click(screen.getByText("Commencer la préparation"));
    await waitFor(() => expect(sb.appels[0].rpc).toBe("preparation_commencer"));
    expect(screen.getByText("Replanifier")).toBeInTheDocument();
  });
  it("montre un refus de la base", async () => {
    const sb = fauxSupabase({ erreurs: { preparation_planifier: { code: "22023", message: "La date de passage doit être aujourd'hui ou plus tard" } } });
    render(<Planification supabase={sb} preparation={{ id: "p1", statut: "demandee", souhaitee_le: "2026-12-19" }} recharger={vi.fn()} />);
    fireEvent.click(screen.getByText("Planifier"));
    expect(await screen.findByRole("alert")).toHaveTextContent("plus tard");
  });
});
