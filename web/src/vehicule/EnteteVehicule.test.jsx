import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import EnteteVehicule from "./EnteteVehicule.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const vehicule = { id: "v1", plaque: "FX-482-KL", modele: "Clio" };

describe("EnteteVehicule", () => {
  it("affiche la plaque, l'alerte et demande un contrôle", async () => {
    const sb = fauxSupabase();
    render(<EnteteVehicule supabase={sb} vehicule={vehicule} alerte={{ type: "vole" }} peutAgir />);
    expect(screen.getByText("Véhicule volé")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Revérifier au SIV"));
    expect(await screen.findByText("Contrôle demandé pour cette nuit")).toBeDisabled();
  });
  it("montre un refus de la base", async () => {
    const sb = fauxSupabase({ erreurs: { controle_demander: { code: "42501", message: "Accès refusé" } } });
    render(<EnteteVehicule supabase={sb} vehicule={vehicule} alerte={null} peutAgir />);
    fireEvent.click(screen.getByText("Revérifier au SIV"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Accès refusé");
  });
  it("n'offre aucune action en lecture seule", () => {
    render(<EnteteVehicule supabase={fauxSupabase()} vehicule={vehicule} alerte={null} peutAgir={false} />);
    expect(screen.queryByRole("button")).toBeNull();
  });
});
