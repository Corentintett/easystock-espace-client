import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Validation from "./Validation.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("Validation", () => {
  it("reste grisée tant qu'il manque une vue, et dit laquelle", () => {
    render(<Validation supabase={fauxSupabase()} preparationId="p1" manquantes={["compteur"]} onFait={vi.fn()} />);
    expect(screen.getByText("Valider la préparation")).toBeDisabled();
    expect(screen.getByText("Il manque : Compteur.")).toBeInTheDocument();
  });
  it("valide quand tout est là", async () => {
    const sb = fauxSupabase();
    const onFait = vi.fn();
    render(<Validation supabase={sb} preparationId="p1" manquantes={[]} onFait={onFait} />);
    fireEvent.click(screen.getByText("Valider la préparation"));
    await waitFor(() => expect(onFait).toHaveBeenCalled());
    expect(sb.appels[0].rpc).toBe("preparation_terminer");
  });
  it("montre le refus de la base", async () => {
    const sb = fauxSupabase({ erreurs: { preparation_terminer: { code: "22023", message: "Photos manquantes : compteur" } } });
    render(<Validation supabase={sb} preparationId="p1" manquantes={[]} onFait={vi.fn()} />);
    fireEvent.click(screen.getByText("Valider la préparation"));
    expect(await screen.findByRole("alert")).toHaveTextContent("Photos manquantes");
  });
});
