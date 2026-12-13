import { describe, expect, it, vi } from "vitest";
import { envoyerLien, seDeconnecter, emailValide } from "./auth.api.js";
import { ErreurDonnees } from "../donnees/verifier.js";

const faux = (error = null) => ({ auth: { signInWithOtp: vi.fn().mockResolvedValue({ error }), signOut: vi.fn().mockResolvedValue({ error }) } });

describe("auth.api", () => {
  it("valide une adresse mail", () => {
    expect(emailValide(" camille@demo.fr ")).toBe(true);
    expect(emailValide("camille@")).toBe(false);
    expect(emailValide("")).toBe(false);
  });
  it("envoie le lien de connexion vers le site", async () => {
    const sb = faux();
    await envoyerLien(sb, " Camille@Demo.fr ", "https://espace.test");
    expect(sb.auth.signInWithOtp).toHaveBeenCalledWith({ email: "camille@demo.fr", options: { emailRedirectTo: "https://espace.test" } });
  });
  it("refuse une adresse invalide sans appeler le serveur", async () => {
    const sb = faux();
    await expect(envoyerLien(sb, "pas-un-mail", "x")).rejects.toThrow(/adresse mail/);
    expect(sb.auth.signInWithOtp).not.toHaveBeenCalled();
  });
  it("fait remonter une erreur du serveur", async () => {
    await expect(seDeconnecter(faux({ message: "panne" }))).rejects.toThrow(ErreurDonnees);
  });
});
