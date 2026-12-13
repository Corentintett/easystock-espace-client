import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import TableControles from "./TableControles.jsx";

const controle = (id, resultat, certificat) => ({ id, resultat, controle_le: "2026-12-13T03:12:00+01:00", titulaire: null, certificat_chemin: certificat, vehicule: { id: `v${id}`, plaque: `GA-12${id}-AB`, prochain_controle_le: null } });

describe("TableControles", () => {
  it("liste les contrôles et ouvre le certificat", () => {
    const onCertificat = vi.fn();
    render(<TableControles controles={[controle(1, "vole", "e/v/c.pdf"), controle(2, "sans_reponse", null)]} onCertificat={onCertificat} />);
    expect(screen.getByText("dossier introuvable")).toBeInTheDocument();
    fireEvent.click(screen.getByText("PDF"));
    expect(onCertificat).toHaveBeenCalledWith("e/v/c.pdf");
  });
  it("dit quand il n'y a rien", () => {
    render(<TableControles controles={[]} onCertificat={() => {}} />);
    expect(screen.getByText(/Aucun contrôle/)).toBeInTheDocument();
  });
});
