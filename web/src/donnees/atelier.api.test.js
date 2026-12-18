import { describe, expect, it } from "vitest";
import { fauxSupabase } from "../test/fauxSupabase.js";
import { lireOperateur, lireDemandesAtelier, planifierPreparation, commencerPreparation, refuserPreparation, terminerPreparation, constaterAbsence, deposerPhoto } from "./atelier.api.js";
import { AccesRefuse } from "./verifier.js";

const preparation = { id: "p1", espace_id: "e1", vehicule_id: "v1" };

describe("atelier.api — lectures", () => {
  it("lit l'opérateur connecté, ou rien pour un client", async () => {
    const sb = fauxSupabase({ tables: { operateurs: [{ nom: "Corentin" }] } });
    expect(await lireOperateur(sb, "u1")).toEqual({ nom: "Corentin" });
    expect(sb.appels[0].chaine.appels).toContainEqual(["eq", "user_id", "u1"]);
    expect(await lireOperateur(fauxSupabase(), "u2")).toBeNull();
  });
  it("lit les demandes de tous les espaces", async () => {
    const sb = fauxSupabase({ tables: { preparations: [{ id: "p1" }, { id: "p2" }] } });
    expect(await lireDemandesAtelier(sb)).toHaveLength(2);
    expect(sb.appels[0].chaine.appels.some(([nom]) => nom === "eq")).toBe(false);
  });
});

describe("atelier.api — actions", () => {
  it("planifie, commence, refuse, termine, constate l'absence", async () => {
    const sb = fauxSupabase();
    await planifierPreparation(sb, "p1", "2026-12-19");
    await commencerPreparation(sb, "p1");
    await refuserPreparation(sb, "p1", "Hors créneau");
    await terminerPreparation(sb, "p1");
    await constaterAbsence(sb, "p1", { motif: "vehicule_absent", note: "B12 vide" });
    expect(sb.appels.map((a) => a.args)).toEqual([
      { p_preparation: "p1", p_le: "2026-12-19" }, { p_preparation: "p1" }, { p_preparation: "p1", p_motif: "Hors créneau" },
      { p_preparation: "p1" }, { p_preparation: "p1", p_motif: "vehicule_absent", p_note: "B12 vide" },
    ]);
  });
  it("range la photo dans le dossier de la préparation puis l'enregistre avec l'heure de prise", async () => {
    const sb = fauxSupabase();
    const fichier = new File(["x"], "IMG.jpg", { type: "image/jpeg", lastModified: Date.parse("2026-12-18T09:00:00Z") });
    await deposerPhoto(sb, preparation, "compteur", fichier, () => "123");
    expect(sb.appels[0]).toMatchObject({ upload: "preparations", chemin: "e1/v1/preparations/p1/compteur-123.jpg" });
    expect(sb.appels[1].args).toEqual({ p_preparation: "p1", p_vue: "compteur", p_chemin: "e1/v1/preparations/p1/compteur-123.jpg", p_prise_le: "2026-12-18T09:00:00.000Z" });
  });
  it("n'enregistre pas la photo si l'envoi échoue", async () => {
    const sb = fauxSupabase({ erreurs: { upload: { code: "42501", message: "refusé" } } });
    await expect(deposerPhoto(sb, preparation, "avant", new File(["x"], "a.jpg"), () => "1")).rejects.toThrow(AccesRefuse);
    expect(sb.appels.some((a) => a.rpc)).toBe(false);
  });
});
