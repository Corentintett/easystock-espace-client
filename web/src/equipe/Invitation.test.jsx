import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Invitation from "./Invitation.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const remplir = (email, nom) => {
  fireEvent.change(screen.getByLabelText("Adresse mail professionnelle"), { target: { value: email } });
  fireEvent.change(screen.getByLabelText("Nom"), { target: { value: nom } });
};

describe("Invitation", () => {
  it("ajoute la personne et vide le formulaire", async () => {
    const onInvite = vi.fn();
    render(<Invitation supabase={fauxSupabase()} espaceId="e1" onInvite={onInvite} />);
    remplir("sarah@demo.fr", "Sarah Benali");
    fireEvent.change(screen.getByLabelText("Périmètre"), { target: { value: "Sud" } });
    fireEvent.click(screen.getByText("Ajouter à l'équipe"));
    expect(await screen.findByText(/Personne ajoutée/)).toBeInTheDocument();
    expect(onInvite).toHaveBeenCalled();
    expect(screen.getByLabelText("Nom")).toHaveValue("");
  });
  it("bloque le bouton tant que l'adresse n'est pas valide", () => {
    render(<Invitation supabase={fauxSupabase()} espaceId="e1" onInvite={vi.fn()} />);
    remplir("sarah@", "Sarah");
    expect(screen.getByText("Ajouter à l'équipe")).toBeDisabled();
  });
  it("montre un doublon refusé par la base", async () => {
    const sb = fauxSupabase({ erreurs: { membre_inviter: { code: "23505", message: "Cette personne fait déjà partie de l'espace" } } });
    render(<Invitation supabase={sb} espaceId="e1" onInvite={vi.fn()} />);
    remplir("sarah@demo.fr", "Sarah");
    fireEvent.click(screen.getByText("Ajouter à l'équipe"));
    expect(await screen.findByRole("alert")).toHaveTextContent("déjà partie");
  });
});
