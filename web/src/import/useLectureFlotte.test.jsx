import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useLectureFlotte from "./useLectureFlotte.js";

const fichier = { name: "flotte.xlsx", arrayBuffer: () => Promise.resolve(new ArrayBuffer(1)) };

describe("useLectureFlotte", () => {
  it("donne l'aperçu du fichier lu", async () => {
    const { result } = renderHook(() => useLectureFlotte(() => ({ lignes: [{ plaque: "A" }], refusees: [] })));
    await act(() => result.current.choisir(fichier));
    expect(result.current.apercu).toEqual({ nom: "flotte.xlsx", lignes: [{ plaque: "A" }], refusees: [] });
  });
  it("garde l'erreur de lecture", async () => {
    const { result } = renderHook(() => useLectureFlotte(() => { throw new Error("colonne absente"); }));
    await act(() => result.current.choisir(fichier));
    expect(result.current.erreur.message).toBe("colonne absente");
  });
  it("ne fait rien sans fichier", async () => {
    const { result } = renderHook(() => useLectureFlotte());
    await act(() => result.current.choisir(undefined));
    expect(result.current.apercu).toBeNull();
  });
});
