import { describe, expect, it } from "vitest";
import { fauxSupabase } from "../test/fauxSupabase.js";
import { traiterAlerte, demanderControle, importerFlotte, deposerCarteGrise, inviterMembre, modifierMembre, noterVisite } from "./actions.api.js";
import { AccesRefuse } from "./verifier.js";

describe("actions.api", () => {
  it("traite une alerte par la fonction contrôlée", async () => {
    const sb = fauxSupabase();
    await traiterAlerte(sb, { alerteId: "a1", etape: "en_cours", responsableId: "m1", note: "appelé" });
    expect(sb.appels[0]).toEqual({ rpc: "alerte_traiter", args: { p_alerte: "a1", p_etape: "en_cours", p_responsable: "m1", p_note: "appelé" } });
  });
  it("demande un contrôle, importe, invite, modifie, note la visite", async () => {
    const sb = fauxSupabase({ rpc: { flotte_importer: { ajoutes: 1 } } });
    await demanderControle(sb, "v1");
    expect(await importerFlotte(sb, "e1", [{ plaque: "GA-123-AB" }])).toEqual({ ajoutes: 1 });
    await inviterMembre(sb, "e1", { email: "a@b.fr", nom: "A", role: "lecture", perimetre: "" });
    await modifierMembre(sb, "m1", { role: "admin", perimetre: null });
    await noterVisite(sb, "e1");
    expect(sb.appels.map((a) => a.rpc)).toEqual(["controle_demander", "flotte_importer", "membre_inviter", "membre_modifier", "visite_noter"]);
  });
  it("range la carte grise dans le dossier de l'espace puis la signale", async () => {
    const sb = fauxSupabase();
    const fichier = { name: "CG scan 1.PDF" };
    await deposerCarteGrise(sb, "e1", "v1", fichier, () => "123");
    expect(sb.appels[0]).toMatchObject({ upload: "cartes-grises", chemin: "e1/v1/123-cg-scan-1.pdf" });
    expect(sb.appels[1].args).toEqual({ p_vehicule: "v1", p_chemin: "e1/v1/123-cg-scan-1.pdf" });
  });
  it("fait remonter un refus d'accès", async () => {
    const sb = fauxSupabase({ erreurs: { membre_inviter: { code: "42501", message: "Accès refusé" } } });
    await expect(inviterMembre(sb, "e1", { email: "a@b.fr", nom: "A", role: "admin" })).rejects.toThrow(AccesRefuse);
  });
});

describe("nomDeFichierSur", () => {
  it("retire accents, espaces et majuscules", async () => {
    const { nomDeFichierSur } = await import("./actions.api.js");
    expect(nomDeFichierSur("Carte grise Éric.JPG")).toBe("carte-grise-eric.jpg");
    expect(nomDeFichierSur("***")).toBe("");
  });
});
