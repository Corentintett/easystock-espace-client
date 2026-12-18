import { describe, expect, it } from "vitest";
import { imageDemo } from "./imageDemo.js";

describe("imageDemo", () => {
  it("affiche le nom du fichier dans une image SVG", () => {
    const image = imageDemo("e/d4/preparations/compteur.jpg");
    expect(image.startsWith("data:image/svg+xml")).toBe(true);
    expect(decodeURIComponent(image)).toContain(">compteur.jpg</text>");
  });
  it("neutralise un nom piégé", () => expect(decodeURIComponent(imageDemo("x/<script>.jpg"))).not.toContain("<script>"));
});
