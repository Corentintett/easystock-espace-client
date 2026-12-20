import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Vehicule from "./Vehicule.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const supabase = () => fauxSupabase({ tables: {
  vehicules: [{ id: "v1", plaque: "FX-482-KL", modele: "Clio" }],
  controles: [{ id: "c", controle_le: "2026-12-13T03:08:00+01:00", resultat: "titulaire_change", titulaire: "Particulier" }],
  alertes: [{ id: "a", type: "titulaire_change", etape: "nouvelle", notes: [{ id: "n", auteur: "Veille", texte: "Alerte ouverte", cree_le: "2026-12-13T03:08:00+01:00" }] }],
  membres: [{ id: "m1", nom: "Julien Roux", role: "gestionnaire" }],
} });

describe("Vehicule", () => {
  it("montre la fiche, l'alerte, le traitement et le journal", async () => {
    render(<Vehicule contexte={{ supabase: supabase(), espaceId: "e1", membre: { role: "gestionnaire" } }} id="v1" />);
    expect(await screen.findByRole("heading", { name: "FX-482-KL" })).toBeInTheDocument();
    expect(screen.getByText("Traitement")).toBeInTheDocument();
    expect(screen.getByText("Alerte ouverte")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Retour aux dossiers" })).toBeInTheDocument();
  });
  it("cache les actions à la lecture seule", async () => {
    render(<Vehicule contexte={{ supabase: supabase(), espaceId: "e1", membre: { role: "lecture" } }} id="v1" />);
    await screen.findByRole("heading", { name: "FX-482-KL" });
    expect(screen.queryByText("Traitement")).toBeNull();
    expect(screen.queryByText("Revérifier au SIV")).toBeNull();
  });
  it("demande un contrôle et le confirme", async () => {
    const sb = supabase();
    render(<Vehicule contexte={{ supabase: sb, espaceId: "e1", membre: { role: "admin" } }} id="v1" />);
    fireEvent.click(await screen.findByText("Revérifier au SIV"));
    expect(await screen.findByText("Contrôle demandé pour cette nuit")).toBeInTheDocument();
    expect(sb.appels.some((a) => a.rpc === "controle_demander")).toBe(true);
  });
  it("affiche l'erreur si le véhicule est hors de portée", async () => {
    render(<Vehicule contexte={{ supabase: fauxSupabase({ erreurs: { vehicules: { message: "aucune ligne" } } }), espaceId: "e1", membre: { role: "admin" } }} id="x" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("aucune ligne");
  });
  it("sans contrôle SIV, montre la fiche simple et ramène aux véhicules", async () => {
    const membre = { role: "admin", espace: { nom: "Mondaycar", services: ["preparation"] } };
    render(<Vehicule contexte={{ supabase: supabase(), espaceId: "e1", membre }} id="v1" />);
    expect(await screen.findByRole("heading", { name: "FX-482-KL" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Retour aux véhicules" })).toHaveAttribute("href", "#/vehicules");
    expect(screen.queryByText("Revérifier au SIV")).toBeNull();
    expect(screen.queryByText("Ce que dit le SIV")).toBeNull();
    expect(screen.queryByText("Traitement")).toBeNull();
  });
});
