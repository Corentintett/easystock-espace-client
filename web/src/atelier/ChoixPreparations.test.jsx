import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ChoixPreparations from "./ChoixPreparations.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const faite = (id, factures = []) => ({ id, plaque: `P-${id}`, type: "preparation_complete", statut: "faite", cloturee_le: "2026-12-18T09:00:00Z", factures });

describe("ChoixPreparations", () => {
  it("ne propose que les préparations pas encore facturées", async () => {
    const basculer = vi.fn();
    const sb = fauxSupabase({ tables: { preparations: [faite("1"), faite("2", [{ facture_id: "f" }])] } });
    render(<ChoixPreparations supabase={sb} espaceId="e1" choisies={[]} basculer={basculer} />);
    fireEvent.click(await screen.findByLabelText(/P-1/));
    expect(basculer).toHaveBeenCalledWith("1");
    expect(screen.queryByText(/P-2/)).toBeNull();
  });
  it("ne montre rien tant qu'aucun espace n'est choisi", () => {
    const { container } = render(<ChoixPreparations supabase={fauxSupabase()} espaceId="" choisies={[]} basculer={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });
  it("dit quand rien n'est à facturer", async () => {
    render(<ChoixPreparations supabase={fauxSupabase()} espaceId="e1" choisies={[]} basculer={vi.fn()} />);
    expect(await screen.findByText(/Aucune préparation faite/)).toBeInTheDocument();
  });
});
