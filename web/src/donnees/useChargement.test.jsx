import { describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import useChargement from "./useChargement.js";

describe("useChargement", () => {
  it("passe de chargement à prêt", async () => {
    const { result } = renderHook(() => useChargement(() => Promise.resolve(42), []));
    expect(result.current.statut).toBe("chargement");
    await waitFor(() => expect(result.current).toMatchObject({ statut: "pret", donnees: 42 }));
  });
  it("garde l'erreur pour l'afficher", async () => {
    const { result } = renderHook(() => useChargement(() => Promise.reject(new Error("panne")), []));
    await waitFor(() => expect(result.current.statut).toBe("erreur"));
    expect(result.current.erreur.message).toBe("panne");
  });
  it("recharge à la demande", async () => {
    const charger = vi.fn().mockResolvedValue(1);
    const { result } = renderHook(() => useChargement(charger, []));
    await waitFor(() => expect(result.current.statut).toBe("pret"));
    await act(() => result.current.recharger());
    expect(charger).toHaveBeenCalledTimes(2);
  });
});
