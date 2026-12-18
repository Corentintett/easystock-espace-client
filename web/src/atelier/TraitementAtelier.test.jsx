import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import TraitementAtelier from "./TraitementAtelier.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const p = { id: "p1", plaque: "GA-123-AB", type: "preparation_complete", lieu: "Flins", souhaitee_le: "2026-12-19", operateur: "Corentin", cloturee_le: "2026-12-18T09:12:00Z" };
const afficher = (statut, photos = []) =>
  render(<TraitementAtelier supabase={fauxSupabase()} fiche={{ preparation: { ...p, statut }, photos }} recharger={vi.fn()} />);

describe("TraitementAtelier", () => {
  it("propose de planifier ou refuser une demande", () => {
    afficher("demandee");
    expect(screen.getByText("Planifier")).toBeInTheDocument();
    expect(screen.getByText("Refuser la demande")).toBeInTheDocument();
    expect(screen.queryByText("Véhicule ou clé indisponible ?")).toBeNull();
  });
  it("propose de commencer, ou de constater l'absence, une préparation planifiée", () => {
    afficher("planifiee");
    expect(screen.getByText("Commencer la préparation")).toBeInTheDocument();
    expect(screen.getByText("Véhicule ou clé indisponible ?")).toBeInTheDocument();
  });
  it("demande les photos d'une préparation en cours", () => {
    afficher("en_cours");
    expect(screen.getByText("Photos de fin de préparation")).toBeInTheDocument();
    expect(screen.queryByText("Refuser la demande")).toBeNull();
  });
  it("relit une préparation close", () => {
    afficher("faite");
    expect(screen.getByText(/Préparation faite le/)).toBeInTheDocument();
  });
});
