import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ChampsDemande from "./ChampsDemande.jsx";
import { saisieVide } from "./useDemande.js";

describe("ChampsDemande", () => {
  it("propose les deux types et transmet chaque saisie", () => {
    const changer = vi.fn(() => vi.fn());
    render(<ChampsDemande saisie={saisieVide()} changer={changer} plaqueFixe={false} />);
    expect(screen.getByRole("option", { name: "Accueil / remise du véhicule" })).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Lieu"), { target: { value: "Flins" } });
    expect(changer).toHaveBeenCalledWith("lieu");
  });
  it("fige la plaque d'une reprise", () => {
    render(<ChampsDemande saisie={saisieVide({ plaque: "GA-123-AB" })} changer={() => () => {}} plaqueFixe />);
    expect(screen.getByLabelText("Plaque")).toBeDisabled();
    expect(screen.getByLabelText("Plaque")).toHaveValue("GA-123-AB");
  });
});
