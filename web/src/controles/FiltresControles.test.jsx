import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FiltresControles from "./FiltresControles.jsx";

const filtres = { plaque: "", resultat: "", periode: "nuit", page: 3 };

describe("FiltresControles", () => {
  it("change un filtre et revient en page 1", () => {
    const onChange = vi.fn();
    render(<FiltresControles filtres={filtres} onChange={onChange} onExporter={() => {}} />);
    fireEvent.change(screen.getByLabelText("Résultat"), { target: { value: "vole" } });
    expect(onChange).toHaveBeenCalledWith({ ...filtres, resultat: "vole", page: 0 });
  });
  it("lance l'export", () => {
    const onExporter = vi.fn();
    render(<FiltresControles filtres={filtres} onChange={() => {}} onExporter={onExporter} />);
    fireEvent.click(screen.getByText("Exporter (Excel)"));
    expect(onExporter).toHaveBeenCalled();
  });
});
