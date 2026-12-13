import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import LigneAlerte from "./LigneAlerte.jsx";

const alerte = (etape, responsable = null) => ({
  id: "a1", type: "vole", etape, ouverte_le: "2026-12-13T03:00:00+01:00", responsable,
  vehicule: { id: "v1", plaque: "GA-123-AB", modele: "Peugeot 2008", client: null },
});
const rendre = (a) => render(<table><tbody><LigneAlerte alerte={a} maintenant={new Date("2026-12-13T09:00:00+01:00")} /></tbody></table>);

describe("LigneAlerte", () => {
  it("propose de traiter une nouvelle alerte sans responsable", () => {
    rendre(alerte("nouvelle"));
    expect(screen.getByText("à assigner")).toBeInTheDocument();
    expect(screen.getByText("Traiter")).toHaveAttribute("href", "#/vehicule/v1");
    expect(screen.getByText("cette nuit")).toBeInTheDocument();
  });
  it("propose d'ouvrir une alerte en cours", () => {
    rendre(alerte("en_cours", { nom: "Julien Roux" }));
    expect(screen.getByText("Ouvrir")).toHaveClass("clair");
    expect(screen.getByText("Julien Roux")).toBeInTheDocument();
  });
});
