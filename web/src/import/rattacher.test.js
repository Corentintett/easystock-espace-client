import { describe, expect, it, vi } from "vitest";
import { rattacherFichiers, deposerLot } from "./rattacher.js";

describe("rattacher", () => {
  const fichiers = [{ name: "GA-123-AB.pdf" }, { name: "scan_0412.jpg" }, { name: "zz999zz.png" }];
  it("rattache chaque fichier à son véhicule par la plaque du nom", () => {
    const { prets, refuses } = rattacherFichiers(fichiers, [{ id: "v1", plaque: "GA-123-AB" }]);
    expect(prets).toEqual([{ fichier: fichiers[0], vehiculeId: "v1", plaque: "GA-123-AB" }]);
    expect(refuses).toEqual([
      { nom: "scan_0412.jpg", raison: "aucune plaque dans le nom du fichier" },
      { nom: "zz999zz.png", raison: "ZZ-999-ZZ n'est pas dans votre flotte" }]);
  });
  it("dépose un par un et compte les échecs sans s'arrêter", async () => {
    const deposer = vi.fn().mockResolvedValueOnce(null).mockRejectedValueOnce(new Error("trop gros"));
    const avancement = vi.fn();
    const prets = [{ fichier: { name: "a" }, vehiculeId: "v1", plaque: "A" }, { fichier: { name: "b" }, vehiculeId: "v2", plaque: "B" }];
    const bilan = await deposerLot(prets, deposer, avancement);
    expect(bilan).toEqual({ deposes: 1, echecs: [{ nom: "b", raison: "trop gros" }] });
    expect(avancement).toHaveBeenLastCalledWith(2, 2);
  });
  it("ne fait rien sur un lot vide", async () => {
    expect(await deposerLot([], vi.fn(), vi.fn())).toEqual({ deposes: 0, echecs: [] });
  });
});
