import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Pagination from "./Pagination.jsx";

describe("Pagination", () => {
  it("affiche la tranche et passe à la page suivante", () => {
    const onPage = vi.fn();
    render(<Pagination page={0} total={120} taille={50} onPage={onPage} />);
    expect(screen.getByText("1–50 sur 120")).toBeInTheDocument();
    expect(screen.getByText("Page précédente")).toBeDisabled();
    fireEvent.click(screen.getByText("Page suivante"));
    expect(onPage).toHaveBeenCalledWith(1);
  });
  it("bloque la dernière page et tient à zéro", () => {
    render(<Pagination page={0} total={0} taille={50} onPage={() => {}} />);
    expect(screen.getByText("0–0 sur 0")).toBeInTheDocument();
    expect(screen.getByText("Page suivante")).toBeDisabled();
  });
});
