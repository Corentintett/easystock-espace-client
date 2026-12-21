import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useConnexion from "./useConnexion.js";

describe("useConnexion", () => {
  it("passe de la saisie à la connexion", async () => {
    const sb = { auth: { signInWithPassword: vi.fn().mockResolvedValue({ data: {}, error: null }) } };
    const { result } = renderHook(() => useConnexion(sb));
    expect(result.current[0].statut).toBe("saisie");
    await act(() => result.current[1]("a@b.fr", "secret123"));
    expect(result.current[0].statut).toBe("connecte");
  });
  it("garde l'erreur", async () => {
    const sb = { auth: { signInWithPassword: vi.fn().mockResolvedValue({ error: { message: "Invalid login credentials" } }) } };
    const { result } = renderHook(() => useConnexion(sb));
    await act(() => result.current[1]("a@b.fr", "faux"));
    expect(result.current[0].erreur.message).toMatch(/mot de passe/);
  });
});
