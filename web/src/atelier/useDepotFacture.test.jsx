import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useDepotFacture, { factureComplete, factureVide } from "./useDepotFacture.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

const pdf = new File(["%PDF"], "f.pdf", { type: "application/pdf" });
const valeur = (value) => ({ target: { value } });

describe("factureComplete", () => {
  const complete = { ...factureVide(), espaceId: "e1", numero: "F-1", montantHt: "100", montantTtc: "120", fichier: pdf };
  it("accepte une facture complète", () => expect(factureComplete(complete)).toBe(true));
  it("refuse un TTC inférieur au HT, un montant nul ou un PDF manquant", () => {
    expect(factureComplete({ ...complete, montantTtc: "90" })).toBe(false);
    expect(factureComplete({ ...complete, montantHt: "0" })).toBe(false);
    expect(factureComplete({ ...complete, fichier: null })).toBe(false);
  });
});

describe("useDepotFacture", () => {
  it("coche des préparations, les oublie au changement d'espace, puis dépose et vide", async () => {
    const sb = fauxSupabase();
    const onDepose = vi.fn();
    const { result } = renderHook(() => useDepotFacture(sb, onDepose));
    act(() => result.current.changer("espaceId")(valeur("e1")));
    act(() => result.current.basculer("p1"));
    act(() => result.current.basculer("p2"));
    act(() => result.current.basculer("p1"));
    expect(result.current.saisie.preparations).toEqual(["p2"]);
    act(() => result.current.changer("espaceId")(valeur("e2")));
    expect(result.current.saisie.preparations).toEqual([]);
    act(() => { result.current.changer("numero")(valeur("F-1")); result.current.changer("montantHt")(valeur("100")); result.current.changer("montantTtc")(valeur("120")); });
    act(() => result.current.choisirFichier({ target: { files: [pdf] } }));
    expect(result.current.complete).toBe(true);
    await act(() => result.current.deposer());
    expect(onDepose).toHaveBeenCalled();
    expect(result.current.saisie.numero).toBe("");
  });
});
