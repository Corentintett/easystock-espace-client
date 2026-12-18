import { describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import useDemande, { saisieVide } from "./useDemande.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

const evenement = (value) => ({ target: { value } });

describe("saisieVide", () => {
  it("part d'une préparation complète pour aujourd'hui", () => {
    expect(saisieVide()).toMatchObject({ plaque: "", type: "preparation_complete", lieu: "" });
  });
  it("reprend le véhicule, le type et le lieu d'une demande non réalisée", () => {
    expect(saisieVide({ plaque: "GA-123-AB", type: "accueil_remise", lieu: "Flins" })).toMatchObject({ plaque: "GA-123-AB", type: "accueil_remise", lieu: "Flins" });
  });
});

describe("useDemande", () => {
  it("retrouve le véhicule par la plaque puis envoie la demande", async () => {
    const sb = fauxSupabase({ tables: { vehicules: [{ id: "v1", plaque: "GA-123-AB" }] }, rpc: { preparation_demander: "p9" } });
    const onDemande = vi.fn();
    const { result } = renderHook(() => useDemande(sb, "e1", null, onDemande));
    expect(result.current.complete).toBe(false);
    act(() => result.current.changer("plaque")(evenement("ga123ab")));
    act(() => result.current.changer("lieu")(evenement("Flins")));
    await act(() => result.current.envoyer());
    expect(onDemande).toHaveBeenCalledWith({ id: "p9", plaque: "GA-123-AB" });
    expect(sb.appels.find((a) => a.rpc).args).toMatchObject({ p_vehicule: "v1", p_lieu: "Flins", p_reprend: null });
    expect(result.current.saisie.plaque).toBe("");
  });
  it("reprend une demande sans chercher la plaque", async () => {
    const sb = fauxSupabase({ rpc: { preparation_demander: "p10" } });
    const reprise = { vehiculeId: "v1", plaque: "GA-123-AB", type: "preparation_complete", lieu: "Flins", reprendId: "p1" };
    const { result } = renderHook(() => useDemande(sb, "e1", reprise, vi.fn()));
    await act(() => result.current.envoyer());
    expect(sb.appels).toHaveLength(1);
    expect(sb.appels[0].args).toMatchObject({ p_vehicule: "v1", p_reprend: "p1" });
  });
  it("montre une plaque absente du parc", async () => {
    const { result } = renderHook(() => useDemande(fauxSupabase(), "e1", null, vi.fn()));
    act(() => result.current.changer("plaque")(evenement("HC-640-BN")));
    await act(() => result.current.envoyer());
    await waitFor(() => expect(result.current.etat.erreur.name).toBe("VehiculeIntrouvable"));
  });
});
