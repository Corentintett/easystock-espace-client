import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useDepotDocument, { documentComplet, documentVide } from "./useDepotDocument.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

const pdf = new File(["%PDF"], "c.pdf", { type: "application/pdf" });
const valeur = (value) => ({ target: { value } });

describe("documentComplet", () => {
  const complet = { ...documentVide(), espaceId: "e1", type: "contrat", titre: "Contrat signé", fichier: pdf };
  it("accepte un document complet", () => expect(documentComplet(complet)).toBe(true));
  it("refuse un titre vide, un espace ou un PDF manquant", () => {
    expect(documentComplet({ ...complet, titre: "  " })).toBe(false);
    expect(documentComplet({ ...complet, espaceId: "" })).toBe(false);
    expect(documentComplet({ ...complet, fichier: null })).toBe(false);
  });
});

describe("useDepotDocument", () => {
  it("dépose le document puis vide la saisie", async () => {
    const sb = fauxSupabase({ rpc: { document_deposer: "d1" } });
    const onDepose = vi.fn();
    const { result } = renderHook(() => useDepotDocument(sb, onDepose));
    expect(result.current.saisie.type).toBe("contrat");
    act(() => { result.current.changer("espaceId")(valeur("e1")); result.current.changer("titre")(valeur("Contrat signé")); });
    act(() => result.current.choisirFichier({ target: { files: [pdf] } }));
    expect(result.current.complet).toBe(true);
    await act(() => result.current.deposer());
    expect(sb.appels.find((a) => a.rpc).args).toMatchObject({ p_espace: "e1", p_type: "contrat", p_titre: "Contrat signé" });
    expect(onDepose).toHaveBeenCalled();
    expect(result.current.saisie.titre).toBe("");
  });
});
