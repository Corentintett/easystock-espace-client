import { describe, expect, it } from "vitest";
import { composantDe, PAGES_COMPOSANTS } from "./pages.js";
import { PAGES } from "./routage/route.js";
import Accueil from "./accueil/Accueil.jsx";

describe("pages", () => {
  it("a un composant pour chaque route", () => expect(Object.keys(PAGES_COMPOSANTS).sort()).toEqual([...PAGES].sort()));
  it("retombe sur l'accueil", () => expect(composantDe("inconnue")).toBe(Accueil));
});
