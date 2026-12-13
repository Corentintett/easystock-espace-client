import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Traitement from "./Traitement.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("Traitement", () => {
  it("enregistre l'étape, le responsable et la note", async () => {
    const supabase = fauxSupabase();
    const onFait = vi.fn();
    const equipe = [{ id: "m1", nom: "Julien Roux", role: "gestionnaire" }, { id: "m2", nom: "DAF", role: "lecture" }];
    render(<Traitement supabase={supabase} alerte={{ id: "a1", etape: "nouvelle", responsable: null }} equipe={equipe} onFait={onFait} />);
    expect(screen.queryByText("DAF")).toBeNull();
    fireEvent.change(screen.getByLabelText("Responsable"), { target: { value: "m1" } });
    fireEvent.change(screen.getByLabelText("Étape"), { target: { value: "en_cours" } });
    fireEvent.change(screen.getByLabelText("Ajouter une note"), { target: { value: "client appelé" } });
    fireEvent.click(screen.getByText("Enregistrer"));
    await waitFor(() => expect(onFait).toHaveBeenCalled());
    expect(supabase.appels[0].args).toEqual({ p_alerte: "a1", p_etape: "en_cours", p_responsable: "m1", p_note: "client appelé" });
  });
  it("montre un refus", async () => {
    const supabase = fauxSupabase({ erreurs: { alerte_traiter: { code: "42501", message: "Véhicule introuvable dans votre périmètre" } } });
    render(<Traitement supabase={supabase} alerte={{ id: "a1", etape: "nouvelle" }} equipe={[]} onFait={vi.fn()} />);
    fireEvent.click(screen.getByText("Enregistrer"));
    expect(await screen.findByRole("alert")).toHaveTextContent("périmètre");
  });
});
