import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ChampPdf from "./ChampPdf.jsx";

const pdf = new File(["%PDF-1.7 contenu"], "contrat-signe.pdf", { type: "application/pdf" });

describe("ChampPdf", () => {
  it("invite à choisir ou glisser un PDF tant qu'aucun n'est choisi", () => {
    render(<ChampPdf fichier={null} onChange={vi.fn()} />);
    expect(screen.getByText("Choisir le PDF")).toBeInTheDocument();
    expect(screen.getByText("ou le glisser ici")).toBeInTheDocument();
    expect(screen.getByLabelText("PDF")).toHaveAttribute("accept", "application/pdf,.pdf");
  });
  it("montre le nom et la taille du PDF choisi, et permet d'en changer", () => {
    render(<ChampPdf fichier={pdf} onChange={vi.fn()} />);
    expect(screen.getByText("contrat-signe.pdf")).toBeInTheDocument();
    expect(screen.getByText("16 o · Changer")).toBeInTheDocument();
  });
  it("transmet le fichier choisi", () => {
    const onChange = vi.fn();
    render(<ChampPdf fichier={null} onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [pdf] } });
    expect(onChange).toHaveBeenCalled();
  });
});
