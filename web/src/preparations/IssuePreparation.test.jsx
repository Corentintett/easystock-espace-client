import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import IssuePreparation from "./IssuePreparation.jsx";

const faite = { statut: "faite", operateur: "Corentin", cloturee_le: "2026-12-18T09:12:00Z" };

describe("IssuePreparation", () => {
  it("dit l'issue et borne la preuve à l'heure du constat", () => {
    render(<IssuePreparation preparation={faite} photos={[{ vue: "avant", deposee_le: "2026-12-18T09:00:00Z" }]} />);
    expect(screen.getByRole("heading")).toHaveTextContent("Préparation faite le 18/12/2026 à 10 h 12");
    expect(screen.getByRole("note")).toHaveTextContent("rien n'est garanti après cette heure");
  });
  it("ne met pas de mention sans photo", () => {
    render(<IssuePreparation preparation={{ statut: "demandee", souhaitee_le: "2026-12-20" }} photos={[]} />);
    expect(screen.queryByRole("note")).toBeNull();
  });
});
