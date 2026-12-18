import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EnteteFicheAtelier from "./EnteteFicheAtelier.jsx";

it("donne l'espace, le véhicule, le lieu, les dates et le commentaire du client", () => {
  render(<EnteteFicheAtelier preparation={{ plaque: "GA-123-AB", espace: { nom: "MondayCar" }, type: "preparation_complete", statut: "planifiee",
    lieu: "Flins, allée B", souhaitee_le: "2026-12-19", planifiee_le: "2026-12-20", commentaire: "Clé à l'accueil" }} />);
  expect(screen.getByText("MondayCar · Préparation complète")).toBeInTheDocument();
  expect(screen.getByText("Voulue le 19/12/2026 · passage prévu le 20/12/2026")).toBeInTheDocument();
  expect(screen.getByText("« Clé à l'accueil »")).toBeInTheDocument();
});
