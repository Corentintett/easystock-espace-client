import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LigneMembre from "./LigneMembre.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const membre = { id: "m2", nom: "Thomas Petit", email: "thomas@demo.fr", role: "gestionnaire", perimetre: null, user_id: "u2", derniere_visite: null };
const rendre = (sb, onModifie = vi.fn()) => render(<table><tbody><LigneMembre supabase={sb} membre={membre} onModifie={onModifie} /></tbody></table>);

describe("LigneMembre", () => {
  it("affiche le membre, tout le parc et jamais venu", () => {
    rendre(fauxSupabase());
    expect(screen.getByText("Tout le parc")).toBeInTheDocument();
    expect(screen.getByText("jamais venue")).toBeInTheDocument();
  });
  it("change rôle et périmètre", async () => {
    const sb = fauxSupabase();
    const onModifie = vi.fn();
    rendre(sb, onModifie);
    fireEvent.click(screen.getByText("Modifier"));
    fireEvent.change(screen.getByLabelText("Nouveau rôle"), { target: { value: "lecture" } });
    fireEvent.change(screen.getByLabelText("Nouveau périmètre"), { target: { value: "Sud" } });
    fireEvent.click(screen.getByText("Enregistrer"));
    await waitFor(() => expect(onModifie).toHaveBeenCalled());
    expect(sb.appels[0].args).toEqual({ p_membre: "m2", p_role: "lecture", p_perimetre: "Sud" });
  });
  it("montre un refus", async () => {
    rendre(fauxSupabase({ erreurs: { membre_modifier: { message: "refusé" } } }));
    fireEvent.click(screen.getByText("Modifier"));
    fireEvent.click(screen.getByText("Enregistrer"));
    expect(await screen.findByRole("alert")).toHaveTextContent("refusé");
  });
});
