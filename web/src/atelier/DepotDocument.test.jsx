import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DepotDocument from "./DepotDocument.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const remplir = () => {
  fireEvent.change(screen.getByLabelText("Espace client"), { target: { value: "e1" } });
  fireEvent.change(screen.getByLabelText("Type"), { target: { value: "pv_remise_cles" } });
  fireEvent.change(screen.getByLabelText("Titre"), { target: { value: "PV de remise des clés" } });
  fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [new File(["%PDF"], "pv.pdf", { type: "application/pdf" })] } });
};

describe("DepotDocument", () => {
  it("dépose le document sur l'espace choisi", async () => {
    const sb = fauxSupabase({ rpc: { document_deposer: "d1" } });
    const onDepose = vi.fn();
    render(<DepotDocument supabase={sb} espaces={[{ id: "e1", nom: "Mondaycar" }]} onDepose={onDepose} />);
    expect(screen.getByText("Déposer le document")).toBeDisabled();
    remplir();
    fireEvent.click(screen.getByText("Déposer le document"));
    expect(await screen.findByText("Document déposé.")).toBeInTheDocument();
    expect(sb.appels.find((a) => a.rpc === "document_deposer").args).toMatchObject({ p_espace: "e1", p_type: "pv_remise_cles" });
    expect(onDepose).toHaveBeenCalled();
  });
  it("montre le refus de la base", async () => {
    const sb = fauxSupabase({ erreurs: { document_deposer: { code: "22023", message: "La date du document est absente ou dans le futur" } } });
    render(<DepotDocument supabase={sb} espaces={[{ id: "e1", nom: "Mondaycar" }]} onDepose={vi.fn()} />);
    remplir();
    fireEvent.click(screen.getByText("Déposer le document"));
    expect(await screen.findByRole("alert")).toHaveTextContent("dans le futur");
  });
});
