import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useEnvoiLien from "./useEnvoiLien.js";

describe("useEnvoiLien", () => {
  it("passe de la saisie à l'envoi confirmé", async () => {
    const sb = { auth: { signInWithOtp: vi.fn().mockResolvedValue({ error: null }) } };
    const { result } = renderHook(() => useEnvoiLien(sb, "https://x"));
    expect(result.current[0].statut).toBe("saisie");
    await act(() => result.current[1]("a@b.fr "));
    expect(result.current[0]).toEqual({ statut: "envoye", email: "a@b.fr" });
  });
  it("garde l'erreur", async () => {
    const { result } = renderHook(() => useEnvoiLien({ auth: {} }, "x"));
    await act(() => result.current[1]("pas-un-mail"));
    expect(result.current[0].statut).toBe("erreur");
  });
});
