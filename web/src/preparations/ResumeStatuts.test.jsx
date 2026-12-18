import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import ResumeStatuts from "./ResumeStatuts.jsx";

describe("ResumeStatuts", () => {
  it("compte les demandes par statut présent", () => {
    render(<ResumeStatuts preparations={[{ statut: "faite" }, { statut: "faite" }, { statut: "non_realisee" }]} />);
    expect(screen.getByText("Faite : 2")).toBeInTheDocument();
    expect(screen.getByText("Non réalisée : 1")).toBeInTheDocument();
    expect(screen.queryByText(/Demandée/)).toBeNull();
  });
  it("ne montre rien sans demande", () => {
    const { container } = render(<ResumeStatuts preparations={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
