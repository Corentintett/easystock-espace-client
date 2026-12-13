import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useDepotCartesGrises from "./useDepotCartesGrises.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("useDepotCartesGrises", () => {
  it("rattache, envoie et fait le bilan", async () => {
    const onFini = vi.fn();
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1", plaque: "GA-123-AB" }] } });
    const { result } = renderHook(() => useDepotCartesGrises(sb, "e1", onFini));
    await act(() => result.current[1]([{ name: "GA-123-AB.pdf" }, { name: "x.pdf" }]));
    expect(result.current[0]).toMatchObject({ statut: "fini", deposes: 1, echecs: [] });
    expect(result.current[0].refuses).toHaveLength(1);
    expect(onFini).toHaveBeenCalled();
  });
  it("passe en erreur si la flotte ne se lit pas", async () => {
    const sb = fauxSupabase({ erreurs: { vehicules: { message: "panne" } } });
    const { result } = renderHook(() => useDepotCartesGrises(sb, "e1"));
    await act(() => result.current[1]([{ name: "GA-123-AB.pdf" }]));
    expect(result.current[0].statut).toBe("erreur");
  });
  it("part en attente", () => {
    const { result } = renderHook(() => useDepotCartesGrises(fauxSupabase(), "e1"));
    expect(result.current[0].statut).toBe("attente");
  });
});
