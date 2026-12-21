import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LigneFactureAtelier from "./LigneFactureAtelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const facture = { id: "f1", numero: "F-1", espace: { nom: "MondayCar" }, emise_le: "2026-12-18", montant_ttc: 120, statut: "a_payer" };
const dansUnTableau = (ligne) => render(<table><tbody>{ligne}</tbody></table>);

describe("LigneFactureAtelier", () => {
  it("marque une facture payée à la date saisie", async () => {
    const sb = fauxSupabase();
    const onPayee = vi.fn();
    dansUnTableau(<LigneFactureAtelier supabase={sb} facture={facture} onPayee={onPayee} />);
    fireEvent.change(screen.getByLabelText("Payée le"), { target: { value: "2026-12-17" } });
    fireEvent.click(screen.getByText("Marquer payée"));
    await waitFor(() => expect(onPayee).toHaveBeenCalled());
    expect(sb.appels[0].args).toEqual({ p_facture: "f1", p_payee_le: "2026-12-17" });
  });
  it("ne propose rien sur une facture déjà payée", () => {
    dansUnTableau(<LigneFactureAtelier supabase={fauxSupabase()} facture={{ ...facture, statut: "payee", payee_le: "2026-12-18" }} onPayee={vi.fn()} />);
    expect(screen.queryByText("Marquer payée")).toBeNull();
    expect(screen.getByText("le 18/12/2026")).toBeInTheDocument();
  });
  it("montre un refus", async () => {
    const sb = fauxSupabase({ erreurs: { facture_marquer_payee: { code: "42501", message: "Accès refusé : action réservée à l'équipe EasyStock" } } });
    dansUnTableau(<LigneFactureAtelier supabase={sb} facture={facture} onPayee={vi.fn()} />);
    fireEvent.click(screen.getByText("Marquer payée"));
    expect(await screen.findByRole("alert")).toHaveTextContent("équipe EasyStock");
  });
  it("propose de coller le lien de paiement d'une facture à payer, pas d'une payée", () => {
    dansUnTableau(<LigneFactureAtelier supabase={fauxSupabase()} facture={facture} onPayee={vi.fn()} />);
    expect(screen.getByLabelText("Lien de paiement Stripe")).toBeInTheDocument();
  });
});
