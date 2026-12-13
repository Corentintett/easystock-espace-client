import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import DepotCartesGrises from "./DepotCartesGrises.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

const deposer = (container, fichiers) => fireEvent.change(container.querySelector("input[type=file]"), { target: { files: fichiers } });

describe("DepotCartesGrises", () => {
  it("rattache, envoie et fait le bilan avec les fichiers refusés", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1", plaque: "GA-123-AB" }] } });
    const onDepose = vi.fn();
    const { container } = render(<DepotCartesGrises supabase={sb} espaceId="e1" onDepose={onDepose} />);
    deposer(container, [{ name: "GA-123-AB.pdf" }, { name: "scan.jpg" }]);
    expect(await screen.findByText(/1 carte grise déposée/)).toBeInTheDocument();
    expect(screen.getByText(/scan.jpg : aucune plaque/)).toBeInTheDocument();
    expect(sb.appels.some((a) => a.upload === "cartes-grises")).toBe(true);
    expect(onDepose).toHaveBeenCalled();
  });
  it("montre l'erreur si la flotte ne se lit pas", async () => {
    const sb = fauxSupabase({ erreurs: { vehicules: { message: "panne" } } });
    const { container } = render(<DepotCartesGrises supabase={sb} espaceId="e1" />);
    deposer(container, [{ name: "GA-123-AB.pdf" }]);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});
