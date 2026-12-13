import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Controles from "./Controles.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const controle = { id: "c", resultat: "vole", controle_le: "2026-12-13T03:12:00+01:00", titulaire: "Loueur", certificat_chemin: null, vehicule: { id: "v", plaque: "GA-123-AB", prochain_controle_le: null } };
const supabase = () => fauxSupabase({
  rpc: { espace_synthese: { vehicules: 1, controles_30_jours: 1, nuit: { vole: 1 } } },
  tables: { controles: [controle], vehicules: [{ id: "w", plaque: "HC-640-BN", carte_grise_etat: "prete" }] },
});

describe("Controles", () => {
  it("montre les chiffres et les contrôles effectués", async () => {
    render(<Controles contexte={{ supabase: supabase(), espaceId: "e1" }} />);
    expect(await screen.findByText("GA-123-AB")).toBeInTheDocument();
    expect(await screen.findByText("1 vérifiées")).toBeInTheDocument();
  });
  it("passe à l'onglet À venir", async () => {
    render(<Controles contexte={{ supabase: supabase(), espaceId: "e1" }} />);
    fireEvent.click(screen.getByRole("tab", { name: "À venir" }));
    expect(await screen.findByText("HC-640-BN")).toBeInTheDocument();
  });
  it("exporte les lignes affichées", async () => {
    const ecrire = vi.fn();
    render(<Controles contexte={{ supabase: supabase(), espaceId: "e1" }} ecrire={ecrire} />);
    await screen.findByText("GA-123-AB");
    fireEvent.click(screen.getByText("Exporter (Excel)"));
    expect(ecrire).toHaveBeenCalled();
  });
});
