import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import LigneDocument from "./LigneDocument.jsx";

const doc = { id: "d1", type: "pv_remise_cles", titre: "PV des clés", date_document: "2026-12-18", chemin: "e1/documents/pv.pdf", espace: { nom: "Mondaycar" } };
const dansUnTableau = (ligne) => render(<table><tbody>{ligne}</tbody></table>);

describe("LigneDocument", () => {
  it("montre le type, le titre et la date", () => {
    dansUnTableau(<LigneDocument document={doc} onTelecharger={vi.fn()} />);
    expect(screen.getByText("PV de remise de clés")).toBeInTheDocument();
    expect(screen.getByText("PV des clés")).toBeInTheDocument();
    expect(screen.getByText("18/12/2026")).toBeInTheDocument();
  });
  it("télécharge le PDF", () => {
    const onTelecharger = vi.fn();
    dansUnTableau(<LigneDocument document={doc} onTelecharger={onTelecharger} avecEspace />);
    expect(screen.getByText("Mondaycar")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Télécharger le PDF"));
    expect(onTelecharger).toHaveBeenCalledWith("e1/documents/pv.pdf");
  });
});
