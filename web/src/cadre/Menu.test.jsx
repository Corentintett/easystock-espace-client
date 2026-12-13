import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Menu from "./Menu.jsx";

const membre = (role) => ({ nom: "Camille Martin", role, espace: { nom: "Loueur Démo SAS" } });

describe("Menu", () => {
  it("montre l'espace, la page active et toutes les pages à l'admin", () => {
    render(<Menu membre={membre("admin")} page="controles" onDeconnexion={() => {}} />);
    expect(screen.getByText("Loueur Démo SAS")).toBeInTheDocument();
    expect(screen.getByText("Contrôles")).toHaveClass("actif");
    expect(screen.getByText("Équipe et accès")).toHaveAttribute("href", "#/equipe");
  });
  it("cache l'équipe et l'import à la lecture seule", () => {
    render(<Menu membre={membre("lecture")} page="accueil" onDeconnexion={() => {}} />);
    expect(screen.queryByText("Équipe et accès")).toBeNull();
    expect(screen.queryByText("Importer flotte et CG")).toBeNull();
  });
  it("déconnecte", () => {
    const onDeconnexion = vi.fn();
    render(<Menu membre={membre("gestionnaire")} page="accueil" onDeconnexion={onDeconnexion} />);
    fireEvent.click(screen.getByText("Se déconnecter"));
    expect(onDeconnexion).toHaveBeenCalled();
  });
});
