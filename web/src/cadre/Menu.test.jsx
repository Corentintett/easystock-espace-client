import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Menu from "./Menu.jsx";
import { entreesVisibles } from "./entrees.js";

const membre = (role, services) => ({ nom: "Camille Martin", role, espace: { nom: "Loueur Démo SAS", services } });
const afficher = (m, page = "accueil", onDeconnexion = () => {}) =>
  render(<Menu membre={m} entrees={entreesVisibles(m)} page={page} onDeconnexion={onDeconnexion} />);

describe("Menu", () => {
  it("montre l'espace, la page active et toutes les pages à l'admin", () => {
    afficher(membre("admin"), "controles");
    expect(screen.getByText("Loueur Démo SAS")).toBeInTheDocument();
    expect(screen.getByText("Contrôles")).toHaveClass("actif");
    expect(screen.getByText("Équipe et accès")).toHaveAttribute("href", "#/equipe");
  });
  it("cache l'équipe et l'import à la lecture seule", () => {
    afficher(membre("lecture"));
    expect(screen.queryByText("Équipe et accès")).toBeNull();
    expect(screen.queryByText("Importer flotte et CG")).toBeNull();
  });
  it("marque Préparations actif sur un rapport de préparation", () => {
    afficher(membre("gestionnaire", ["preparation"]), "preparation");
    expect(screen.getByText("Préparations")).toHaveClass("actif");
    expect(screen.queryByText("Contrôles")).toBeNull();
  });
  it("déconnecte", () => {
    const onDeconnexion = vi.fn();
    afficher(membre("gestionnaire"), "accueil", onDeconnexion);
    expect(screen.getByText("Mot de passe")).toHaveAttribute("href", "#/mot-de-passe");
    fireEvent.click(screen.getByText("Se déconnecter"));
    expect(onDeconnexion).toHaveBeenCalled();
  });
  it("marque l'offre du contrôle des cartes grises d'un badge « En plus »", () => {
    afficher(membre("lecture", ["preparation"]));
    const offre = screen.getByRole("link", { name: /Contrôle des cartes grises/ });
    expect(offre).toHaveAttribute("href", "#/offre-controle");
    expect(offre).toHaveTextContent("En plus");
  });
});
