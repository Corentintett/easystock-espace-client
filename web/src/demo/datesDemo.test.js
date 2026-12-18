import { describe, expect, it } from "vitest";
import { instantDecale, jourDecale } from "./datesDemo.js";

const maintenant = new Date("2026-12-18T10:00:00Z");

describe("dates de la démo", () => {
  it("décale un jour", () => {
    expect(jourDecale(maintenant, 1)).toBe("2026-12-19");
    expect(jourDecale(maintenant, -2)).toBe("2026-12-16");
  });
  it("décale un instant en jours et en heures", () => expect(instantDecale(maintenant, -1, 2)).toBe("2026-12-17T12:00:00.000Z"));
});
