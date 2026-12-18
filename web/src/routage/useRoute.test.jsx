import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useRoute from "./useRoute.js";

describe("useRoute", () => {
  it("suit les changements d'ancre", () => {
    window.location.hash = "#/controles";
    const { result } = renderHook(() => useRoute());
    expect(result.current.page).toBe("controles");
    act(() => {
      window.location.hash = "#/vehicule/v9";
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(result.current).toEqual({ page: "vehicule", id: "v9" });
  });
});

describe("useRoute sur d'autres pages", () => {
  it("lit les pages qu'on lui donne", async () => {
    const { PAGES_ATELIER } = await import("./route.js");
    window.location.hash = "#/atelier-factures";
    const { result } = renderHook(() => useRoute(PAGES_ATELIER));
    expect(result.current.page).toBe("atelier-factures");
  });
});
