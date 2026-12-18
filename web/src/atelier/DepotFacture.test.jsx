import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DepotFacture from "./DepotFacture.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const remplir = () => {
  fireEvent.change(screen.getByLabelText("Espace client"), { target: { value: "e1" } });
  fireEvent.change(screen.getByLabelText("Numéro"), { target: { value: "F-2026-001" } });
  fireEvent.change(screen.getByLabelText("Montant HT (€)"), { target: { value: "100" } });
  fireEvent.change(screen.getByLabelText("Montant TTC (€)"), { target: { value: "120" } });
  fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [new File(["%PDF"], "f.pdf", { type: "application/pdf" })] } });
};

describe("DepotFacture", () => {
  it("dépose la facture sur l'espace choisi", async () => {
    const sb = fauxSupabase({ rpc: { facture_deposer: "f1" } });
    const onDepose = vi.fn();
    render(<DepotFacture supabase={sb} espaces={[{ id: "e1", nom: "MondayCar" }]} onDepose={onDepose} />);
    expect(screen.getByText("Déposer la facture")).toBeDisabled();
    remplir();
    fireEvent.click(screen.getByText("Déposer la facture"));
    expect(await screen.findByText("Facture déposée.")).toBeInTheDocument();
    expect(sb.appels.find((a) => a.rpc === "facture_deposer").args.p_espace).toBe("e1");
    expect(onDepose).toHaveBeenCalled();
  });
  it("montre un numéro déjà utilisé", async () => {
    const sb = fauxSupabase({ erreurs: { facture_deposer: { code: "23505", message: "Numéro de facture déjà utilisé, ou préparation déjà facturée" } } });
    render(<DepotFacture supabase={sb} espaces={[{ id: "e1", nom: "MondayCar" }]} onDepose={vi.fn()} />);
    remplir();
    fireEvent.click(screen.getByText("Déposer la facture"));
    expect(await screen.findByRole("alert")).toHaveTextContent("déjà utilisé");
  });
});
