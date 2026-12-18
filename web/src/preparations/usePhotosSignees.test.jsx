import { describe, expect, it } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import usePhotosSignees from "./usePhotosSignees.js";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("usePhotosSignees", () => {
  it("donne un lien signé par photo, dans l'ordre du tour", async () => {
    const photos = [{ vue: "compteur", chemin: "e/v/c.jpg", deposee_le: "1" }, { vue: "avant", chemin: "e/v/a.jpg", deposee_le: "1" }];
    const sb = fauxSupabase();
    const { result } = renderHook(() => usePhotosSignees(sb, photos));
    await waitFor(() => expect(result.current.statut).toBe("pret"));
    expect(result.current.donnees.map((p) => p.url)).toEqual(["https://signe/e/v/a.jpg", "https://signe/e/v/c.jpg"]);
  });
});
