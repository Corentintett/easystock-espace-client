import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useDepotPhoto from "./useDepotPhoto.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

const preparation = { id: "p1", espace_id: "e1", vehicule_id: "v1" };

describe("useDepotPhoto", () => {
  it("réduit la photo, l'envoie, puis prévient", async () => {
    const sb = fauxSupabase();
    const onDepose = vi.fn();
    const reduite = new File(["petite"], "a.jpg", { type: "image/jpeg" });
    const reduire = vi.fn().mockResolvedValue(reduite);
    const { result } = renderHook(() => useDepotPhoto(sb, preparation, "avant", onDepose, reduire));
    await act(() => result.current[1](new File(["grosse"], "a.heic")));
    expect(sb.appels[0].fichier).toBe(reduite);
    expect(onDepose).toHaveBeenCalled();
    expect(result.current[0].statut).toBe("fait");
  });
  it("garde l'erreur visible si la photo est illisible", async () => {
    const reduire = vi.fn().mockRejectedValue(new Error("Image vide : reprenez la photo."));
    const { result } = renderHook(() => useDepotPhoto(fauxSupabase(), preparation, "avant", vi.fn(), reduire));
    await act(() => result.current[1](new File(["x"], "a.jpg")));
    expect(result.current[0].erreur.message).toMatch(/reprenez/);
  });
});
