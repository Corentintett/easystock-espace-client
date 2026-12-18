import { describe, expect, it, vi } from "vitest";
import { dimensionsReduites, reduirePhoto } from "./photo.js";

describe("dimensionsReduites", () => {
  it("ramène le plus grand côté à 1 600 px en gardant les proportions", () => {
    expect(dimensionsReduites(4000, 3000)).toEqual({ largeur: 1600, hauteur: 1200 });
    expect(dimensionsReduites(3000, 4000)).toEqual({ largeur: 1200, hauteur: 1600 });
  });
  it("ne grossit pas une petite photo", () => expect(dimensionsReduites(800, 600)).toEqual({ largeur: 800, hauteur: 600 }));
  it("refuse une image vide", () => expect(() => dimensionsReduites(0, 10)).toThrow(/vide/));
});

describe("reduirePhoto", () => {
  it("redessine la photo en JPEG réduit, en gardant le nom et l'heure", async () => {
    const dessiner = vi.fn().mockResolvedValue(new Blob(["x"], { type: "image/jpeg" }));
    const outils = { ouvrir: vi.fn().mockResolvedValue({ width: 4000, height: 3000 }), dessiner };
    const fichier = new File(["grosse"], "IMG_1.HEIC", { type: "image/heic", lastModified: 1766052000000 });
    const reduite = await reduirePhoto(fichier, outils);
    expect(dessiner).toHaveBeenCalledWith({ width: 4000, height: 3000 }, 1600, 1200);
    expect(reduite.type).toBe("image/jpeg");
    expect(reduite.name).toBe("IMG_1.jpg");
    expect(reduite.lastModified).toBe(1766052000000);
  });
  it("envoie la photo telle quelle si le navigateur ne sait pas la redessiner", async () => {
    const fichier = new File(["x"], "a.jpg", { type: "image/jpeg" });
    expect(await reduirePhoto(fichier, null)).toBe(fichier);
  });
  it("fait remonter une photo illisible", async () => {
    const outils = { ouvrir: vi.fn().mockRejectedValue(new Error("format non pris en charge")), dessiner: vi.fn() };
    await expect(reduirePhoto(new File(["x"], "a.jpg"), outils)).rejects.toThrow(/format/);
  });
});
