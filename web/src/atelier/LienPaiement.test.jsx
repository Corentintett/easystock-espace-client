import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LienPaiement from "./LienPaiement.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const facture = { id: "f1", statut: "a_payer", lien_paiement: null };

describe("LienPaiement", () => {
  it("enregistre le lien Stripe collé", async () => {
    const sb = fauxSupabase();
    const onPose = vi.fn();
    render(<LienPaiement supabase={sb} facture={facture} onPose={onPose} />);
    fireEvent.change(screen.getByLabelText("Lien de paiement Stripe"), { target: { value: "https://buy.stripe.com/test_1" } });
    fireEvent.click(screen.getByText("Enregistrer le lien"));
    await waitFor(() => expect(onPose).toHaveBeenCalled());
    expect(sb.appels[0]).toEqual({ rpc: "facture_poser_lien", args: { p_facture: "f1", p_lien: "https://buy.stripe.com/test_1" } });
  });
  it("part du lien déjà posé", () => {
    render(<LienPaiement supabase={fauxSupabase()} facture={{ ...facture, lien_paiement: "https://buy.stripe.com/x" }} onPose={vi.fn()} />);
    expect(screen.getByLabelText("Lien de paiement Stripe")).toHaveValue("https://buy.stripe.com/x");
  });
  it("dit quoi faire d'un lien qui n'est pas une page Stripe", async () => {
    const sb = fauxSupabase();
    render(<LienPaiement supabase={sb} facture={facture} onPose={vi.fn()} />);
    fireEvent.change(screen.getByLabelText("Lien de paiement Stripe"), { target: { value: "https://pirate.fr" } });
    fireEvent.click(screen.getByText("Enregistrer le lien"));
    expect(await screen.findByRole("alert")).toHaveTextContent("lien Stripe");
    expect(sb.appels).toHaveLength(0);
  });
});
