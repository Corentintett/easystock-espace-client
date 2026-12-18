import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import CasePhoto from "./CasePhoto.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const preparation = { id: "p1", espace_id: "e1", vehicule_id: "v1" };

describe("CasePhoto", () => {
  it("ouvre l'appareil photo arrière et envoie la photo prise", async () => {
    const sb = fauxSupabase();
    const onDepose = vi.fn();
    render(<CasePhoto supabase={sb} preparation={preparation} vue="compteur" onDepose={onDepose} />);
    const champ = screen.getByLabelText(/Compteur/);
    expect(champ).toHaveAttribute("capture", "environment");
    fireEvent.change(champ, { target: { files: [new File(["x"], "c.jpg", { type: "image/jpeg" })] } });
    await waitFor(() => expect(onDepose).toHaveBeenCalled());
    expect(sb.appels.find((a) => a.rpc).args.p_vue).toBe("compteur");
  });
  it("montre l'heure de la photo déjà déposée", () => {
    render(<CasePhoto supabase={fauxSupabase()} preparation={preparation} vue="avant" photo={{ deposee_le: "2026-12-18T09:12:00Z" }} onDepose={vi.fn()} />);
    expect(screen.getByText("Déposée à 10 h 12 · reprendre")).toBeInTheDocument();
  });
  it("montre un envoi refusé", async () => {
    const sb = fauxSupabase({ erreurs: { upload: { message: "Réseau indisponible" } } });
    render(<CasePhoto supabase={sb} preparation={preparation} vue="avant" onDepose={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/Face avant/), { target: { files: [new File(["x"], "a.jpg")] } });
    expect(await screen.findByRole("alert")).toHaveTextContent("Réseau indisponible");
  });
});
