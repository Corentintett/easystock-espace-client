import { describe, expect, it } from "vitest";
import { pageAtelier, PAGES_ATELIER_COMPOSANTS } from "./pagesAtelier.js";
import { PAGES_ATELIER } from "../routage/route.js";
import ListeAtelier from "./ListeAtelier.jsx";

describe("pages de l'atelier", () => {
  it("a un composant par route", () => expect(Object.keys(PAGES_ATELIER_COMPOSANTS).sort()).toEqual([...PAGES_ATELIER].sort()));
  it("retombe sur la liste", () => expect(pageAtelier("inconnue")).toBe(ListeAtelier));
});
