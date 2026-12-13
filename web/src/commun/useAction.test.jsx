import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useAction from "./useAction.js";

describe("useAction", () => {
  it("lance l'action puis la suite", async () => {
    const apres = vi.fn();
    const { result } = renderHook(() => useAction((x) => Promise.resolve(x * 2), apres));
    await act(() => result.current[1](21));
    expect(result.current[0]).toEqual({ statut: "fait", resultat: 42 });
    expect(apres).toHaveBeenCalledWith(42);
  });
  it("garde l'erreur et ne lance pas la suite", async () => {
    const apres = vi.fn();
    const { result } = renderHook(() => useAction(() => Promise.reject(new Error("refusé")), apres));
    await act(() => result.current[1]());
    expect(result.current[0].erreur.message).toBe("refusé");
    expect(apres).not.toHaveBeenCalled();
  });
  it("part au repos", () => {
    const { result } = renderHook(() => useAction(vi.fn()));
    expect(result.current[0].statut).toBe("repos");
  });
});
