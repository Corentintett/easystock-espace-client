import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Equipe from "./Equipe.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const membres = [
  { id: "m1", nom: "Camille Martin", email: "camille@demo.fr", role: "admin", perimetre: null, user_id: "u1", derniere_visite: null },
  { id: "m2", nom: "Thomas Petit", email: "thomas@demo.fr", role: "gestionnaire", perimetre: "Sud", user_id: null },
];
const contexte = (supabase, roleMembre = "admin") => ({ supabase, espaceId: "e1", membre: { role: roleMembre } });

describe("Equipe", () => {
  it("liste les membres et leur état de connexion", async () => {
    render(<Equipe contexte={contexte(fauxSupabase({ tables: { membres } }))} />);
    expect(await screen.findByText("Membres (2)")).toBeInTheDocument();
    expect(screen.getByText("pas encore connectée")).toBeInTheDocument();
    expect(screen.getByText("Sud")).toBeInTheDocument();
  });
  it("change le rôle d'un membre et montre un refus", async () => {
    const sb = fauxSupabase({ tables: { membres }, erreurs: { membre_modifier: { message: "Il faut garder au moins un admin dans l'espace" } } });
    render(<Equipe contexte={contexte(sb)} />);
    fireEvent.click((await screen.findAllByText("Modifier"))[0]);
    fireEvent.change(screen.getByLabelText("Nouveau rôle"), { target: { value: "lecture" } });
    fireEvent.click(screen.getByText("Enregistrer"));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent("au moins un admin"));
  });
  it("refuse la page à qui n'est pas admin", () => {
    render(<Equipe contexte={contexte(fauxSupabase(), "gestionnaire")} />);
    expect(screen.getByRole("alert")).toHaveTextContent("réservée aux admins");
  });
});
