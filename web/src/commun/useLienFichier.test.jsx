import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useLienFichier from "./useLienFichier.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("useLienFichier", () => {
  it("ouvre le lien signé", async () => {
    const ouvrir = vi.fn();
    const { result } = renderHook(() => useLienFichier(fauxSupabase(), ouvrir));
    await act(() => result.current.ouvrirFichier("certificats", "e/v/c.pdf"));
    expect(ouvrir).toHaveBeenCalledWith("https://signe/e/v/c.pdf");
  });
  it("garde l'erreur pour l'afficher", async () => {
    const supabase = { storage: { from: () => ({ createSignedUrl: () => Promise.resolve({ data: null, error: { message: "introuvable" } }) }) } };
    const { result } = renderHook(() => useLienFichier(supabase, vi.fn()));
    await act(() => result.current.ouvrirFichier("certificats", "x"));
    expect(result.current.erreur.message).toBe("introuvable");
  });
});
