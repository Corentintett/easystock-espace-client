import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DepotFlotte from "./DepotFlotte.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const fichier = { name: "flotte.xlsx", arrayBuffer: () => Promise.resolve(new ArrayBuffer(1)) };
const lire = () => ({ lignes: [{ plaque: "GA-123-AB" }], refusees: [{ numero: 3, valeur: "1234", raison: "plaque invalide" }] });

describe("DepotFlotte", () => {
  it("montre l'aperçu puis importe et fait le bilan", async () => {
    const sb = fauxSupabase({ rpc: { flotte_importer: { ajoutes: 1, mis_a_jour: 0, sortis: 0, refuses: 0 } } });
    const onImporte = vi.fn();
    const { container } = render(<DepotFlotte supabase={sb} espaceId="e1" peutImporter onImporte={onImporte} lire={lire} />);
    fireEvent.change(container.querySelector("input[type=file]"), { target: { files: [fichier] } });
    expect(await screen.findByText(/Ligne 3/)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Importer 1 véhicule"));
    expect(await screen.findByText("Import terminé")).toBeInTheDocument();
    expect(sb.appels[0].args).toEqual({ p_espace: "e1", p_lignes: [{ plaque: "GA-123-AB" }] });
    expect(onImporte).toHaveBeenCalled();
  });
  it("réserve l'import à l'admin", () => {
    render(<DepotFlotte supabase={fauxSupabase()} espaceId="e1" peutImporter={false} />);
    expect(screen.getByText(/Seul un admin/)).toBeInTheDocument();
  });
  it("numérote l'étape et parle du parc surveillé avec le contrôle SIV", () => {
    render(<DepotFlotte supabase={fauxSupabase()} espaceId="e1" peutImporter={false} />);
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText(/sort du parc surveillé/)).toBeInTheDocument();
  });
  it("sans contrôle SIV, ne numérote pas et ne parle pas de surveillance", () => {
    render(<DepotFlotte supabase={fauxSupabase()} espaceId="e1" peutImporter={false} avecSiv={false} />);
    expect(screen.queryByText("1")).toBeNull();
    expect(screen.queryByText(/surveillé/)).toBeNull();
    expect(screen.getByText(/sort de votre parc/)).toBeInTheDocument();
  });
});
