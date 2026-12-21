import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useOuvertureMotDePasse from "./useOuvertureMotDePasse.js";

const aller = (ancre) => act(() => { window.location.hash = ancre; window.dispatchEvent(new HashChangeEvent("hashchange")); });

describe("useOuvertureMotDePasse", () => {
  it("ouvre sans mot de passe choisi, puis ferme", () => {
    window.location.hash = "#/";
    const { result } = renderHook(() => useOuvertureMotDePasse(false));
    expect(result.current[0]).toBe(true);
    act(() => result.current[1]());
    expect(result.current[0]).toBe(false);
  });
  it("suit l'ancre #/mot-de-passe et la quitte en fermant", () => {
    window.location.hash = "#/";
    const { result } = renderHook(() => useOuvertureMotDePasse(true));
    expect(result.current[0]).toBe(false);
    aller("#/mot-de-passe");
    expect(result.current[0]).toBe(true);
    act(() => result.current[1]());
    expect(result.current[0]).toBe(false);
    expect(window.location.hash).toBe("#/");
  });
});
