import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import NouvelleDemande from "./NouvelleDemande.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("NouvelleDemande", () => {
  it("envoie la demande et donne le lien de suivi", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1", plaque: "GA-123-AB" }] }, rpc: { preparation_demander: "p9" } });
    const onDemande = vi.fn();
    render(<NouvelleDemande supabase={sb} espaceId="e1" onDemande={onDemande} />);
    expect(screen.getByText("Envoyer la demande")).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Plaque"), { target: { value: "GA-123-AB" } });
    fireEvent.change(screen.getByLabelText("Lieu"), { target: { value: "Flins" } });
    fireEvent.click(screen.getByText("Envoyer la demande"));
    expect(await screen.findByRole("link", { name: "Suivre la demande" })).toHaveAttribute("href", "#/preparation/p9");
    expect(onDemande).toHaveBeenCalled();
  });
  it("montre le refus de la base", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1", plaque: "GA-123-AB" }] },
      erreurs: { preparation_demander: { code: "42501", message: "Ce service n'est pas souscrit par votre espace" } } });
    render(<NouvelleDemande supabase={sb} espaceId="e1" onDemande={vi.fn()} />);
    fireEvent.change(screen.getByLabelText("Plaque"), { target: { value: "GA-123-AB" } });
    fireEvent.change(screen.getByLabelText("Lieu"), { target: { value: "Flins" } });
    fireEvent.click(screen.getByText("Envoyer la demande"));
    expect(await screen.findByRole("alert")).toHaveTextContent("pas souscrit");
  });
  it("titre autrement une reprise", () => {
    render(<NouvelleDemande supabase={fauxSupabase()} espaceId="e1" reprise={{ plaque: "GA-123-AB", vehiculeId: "v1" }} onDemande={vi.fn()} />);
    expect(screen.getByText("Redemander la préparation")).toBeInTheDocument();
  });
});
