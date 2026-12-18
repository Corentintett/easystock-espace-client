import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import RapportPreparation from "./RapportPreparation.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const p = { id: "p1", vehicule_id: "v1", plaque: "GA-123-AB", type: "preparation_complete", lieu: "Flins", souhaitee_le: "2026-12-19",
  demandee_le: "2026-12-17T08:00:00Z", cloturee_le: "2026-12-18T09:12:00Z", operateur: "Corentin" };
const contexte = (role) => ({ supabase: fauxSupabase(), espaceId: "e1", membre: { role } });

describe("RapportPreparation", () => {
  it("propose de redemander après un passage pour rien", () => {
    const fiche = { preparation: { ...p, statut: "non_realisee", motif_non_realisation: "vehicule_absent" }, photos: [], factures: [] };
    render(<RapportPreparation contexte={contexte("gestionnaire")} fiche={fiche} recharger={vi.fn()} />);
    expect(screen.getByText("Redemander la préparation")).toBeInTheDocument();
    expect(screen.getByLabelText("Plaque")).toHaveValue("GA-123-AB");
  });
  it("montre l'issue, la frise et la facture d'une préparation faite, sans reprise", () => {
    const fiche = { preparation: { ...p, statut: "faite" }, photos: [], factures: [{ id: "f1", numero: "F-1", statut: "payee" }] };
    render(<RapportPreparation contexte={contexte("admin")} fiche={fiche} recharger={vi.fn()} />);
    expect(screen.getByText(/Préparation faite le 18\/12\/2026/)).toBeInTheDocument();
    expect(screen.getByText("Facture F-1")).toBeInTheDocument();
    expect(screen.queryByText("Redemander la préparation")).toBeNull();
    expect(screen.queryByText("Annuler la demande")).toBeNull();
  });
});
