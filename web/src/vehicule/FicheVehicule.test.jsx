import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import FicheVehicule from "./FicheVehicule.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const fiche = (alertes) => ({ vehicule: { id: "v", plaque: "FX-482-KL" }, controles: [], equipe: [], alertes });

describe("FicheVehicule", () => {
  it("propose le traitement de l'alerte ouverte", () => {
    render(<FicheVehicule supabase={fauxSupabase()} fiche={fiche([{ id: "a", type: "gage", etape: "nouvelle", notes: [] }])} peutAgir ouvrirFichier={vi.fn()} recharger={vi.fn()} />);
    expect(screen.getByText("Traitement")).toBeInTheDocument();
  });
  it("n'offre pas de traitement sans alerte ouverte", () => {
    render(<FicheVehicule supabase={fauxSupabase()} fiche={fiche([{ id: "a", type: "gage", etape: "levee", notes: [] }])} peutAgir ouvrirFichier={vi.fn()} recharger={vi.fn()} />);
    expect(screen.queryByText("Traitement")).toBeNull();
  });
});
