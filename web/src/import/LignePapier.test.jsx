import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LignePapier from "./LignePapier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const rendre = (props) => render(<table><tbody><LignePapier espaceId="e1" {...props} /></tbody></table>);

describe("LignePapier", () => {
  it("dépose le fichier choisi pour ce véhicule", async () => {
    const sb = fauxSupabase();
    const onDepose = vi.fn();
    const { container } = rendre({ supabase: sb, vehicule: { id: "v1", plaque: "HF-230-LP", carte_grise_etat: "manquante" }, peutDeposer: true, onDepose });
    expect(screen.getByText("Déposer")).toBeInTheDocument();
    fireEvent.change(container.querySelector("input[type=file]"), { target: { files: [{ name: "cg.pdf" }] } });
    await waitFor(() => expect(onDepose).toHaveBeenCalled());
    expect(sb.appels.at(-1).args.p_chemin).toMatch(/^e1\/v1\/\d+-cg\.pdf$/);
  });
  it("affiche la note de lecture et l'échec d'envoi", async () => {
    const sb = fauxSupabase({ erreurs: { upload: { message: "fichier trop lourd" } } });
    const vehicule = { id: "v1", plaque: "GQ-118-RS", carte_grise_etat: "illisible", carte_grise_chemin: "e1/v1/scan.jpg", carte_grise_note: "date I illisible" };
    const { container } = rendre({ supabase: sb, vehicule, peutDeposer: true, onDepose: vi.fn() });
    expect(screen.getByText("scan.jpg")).toBeInTheDocument();
    expect(screen.getByText("date I illisible")).toBeInTheDocument();
    fireEvent.change(container.querySelector("input[type=file]"), { target: { files: [{ name: "x.pdf" }] } });
    expect(await screen.findByRole("alert")).toHaveTextContent("trop lourd");
  });
  it("ne propose rien en lecture seule", () => {
    rendre({ supabase: fauxSupabase(), vehicule: { id: "v", plaque: "X", carte_grise_etat: "manquante" }, peutDeposer: false });
    expect(screen.queryByText("Déposer")).toBeNull();
  });
});
