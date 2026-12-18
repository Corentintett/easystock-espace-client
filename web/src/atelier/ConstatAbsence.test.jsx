import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ConstatAbsence from "./ConstatAbsence.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const preparation = { id: "p1", espace_id: "e1", vehicule_id: "v1" };

describe("ConstatAbsence", () => {
  it("exige la photo de l'emplacement avant de clore", () => {
    render(<ConstatAbsence supabase={fauxSupabase()} preparation={preparation} photos={[]} recharger={vi.fn()} />);
    expect(screen.getByText("Clore : non réalisée")).toBeDisabled();
  });
  it("clôt avec le motif et la note", async () => {
    const sb = fauxSupabase();
    const recharger = vi.fn();
    const photos = [{ id: "e", vue: "emplacement", deposee_le: "2026-12-18T09:40:00Z" }];
    render(<ConstatAbsence supabase={sb} preparation={preparation} photos={photos} recharger={recharger} />);
    fireEvent.change(screen.getByLabelText("Motif"), { target: { value: "cle_indisponible" } });
    fireEvent.change(screen.getByLabelText("Note pour le client"), { target: { value: "Boîte à clés vide" } });
    fireEvent.click(screen.getByText("Clore : non réalisée"));
    await waitFor(() => expect(recharger).toHaveBeenCalled());
    expect(sb.appels[0].args).toEqual({ p_preparation: "p1", p_motif: "cle_indisponible", p_note: "Boîte à clés vide" });
  });
});
