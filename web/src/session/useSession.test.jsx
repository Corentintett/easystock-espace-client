import { describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import useSession from "./useSession.js";

function fauxAuth(session) {
  let ecouteur;
  return {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session }, error: null }),
      onAuthStateChange: (f) => { ecouteur = f; return { data: { subscription: { unsubscribe: vi.fn() } } }; },
    },
    declencher: (s) => ecouteur("SIGNED_IN", s),
  };
}

describe("useSession", () => {
  it("dit déconnecté sans session", async () => {
    const { result } = renderHook(() => useSession(fauxAuth(null)));
    await waitFor(() => expect(result.current.statut).toBe("deconnecte"));
  });
  it("suit la connexion", async () => {
    const sb = fauxAuth(null);
    const { result } = renderHook(() => useSession(sb));
    await waitFor(() => expect(result.current.statut).toBe("deconnecte"));
    act(() => sb.declencher({ user: { id: "u1" } }));
    expect(result.current).toEqual({ statut: "connecte", user: { id: "u1" } });
  });
  it("garde l'utilisateur d'une session existante", async () => {
    const { result } = renderHook(() => useSession(fauxAuth({ user: { id: "u2" } })));
    await waitFor(() => expect(result.current.user).toEqual({ id: "u2" }));
  });
});
