import { describe, expect, it, vi } from "vitest";
import {
  seConnecter, choisirMotDePasse, verifierMotDePasse,
  IdentifiantsIncorrects, MotDePasseTropCourt, MotsDePasseDifferents,
} from "./motDePasse.api.js";
import { AdresseInvalide } from "../session/auth.api.js";
import { ErreurDonnees } from "../donnees/verifier.js";

const faux = (error = null) => ({ auth: {
  signInWithPassword: vi.fn().mockResolvedValue({ data: {}, error }),
  updateUser: vi.fn().mockResolvedValue({ data: {}, error }),
} });

describe("verifierMotDePasse", () => {
  it("accepte 8 caractères identiques aux deux saisies", () => {
    expect(() => verifierMotDePasse("abcd1234", "abcd1234")).not.toThrow();
  });
  it("refuse un mot de passe trop court", () => {
    expect(() => verifierMotDePasse("abc", "abc")).toThrow(MotDePasseTropCourt);
  });
  it("refuse deux saisies différentes", () => {
    expect(() => verifierMotDePasse("abcd1234", "abcd1235")).toThrow(MotsDePasseDifferents);
  });
});

describe("seConnecter", () => {
  it("connecte avec l'adresse en minuscules", async () => {
    const sb = faux();
    await seConnecter(sb, " Camille@Demo.fr ", "secret123");
    expect(sb.auth.signInWithPassword).toHaveBeenCalledWith({ email: "camille@demo.fr", password: "secret123" });
  });
  it("refuse une adresse invalide sans appeler le serveur", async () => {
    const sb = faux();
    await expect(seConnecter(sb, "camille", "x")).rejects.toThrow(AdresseInvalide);
    expect(sb.auth.signInWithPassword).not.toHaveBeenCalled();
  });
  it("traduit des identifiants refusés", async () => {
    const sb = faux({ message: "Invalid login credentials", code: "invalid_credentials" });
    await expect(seConnecter(sb, "a@b.fr", "faux")).rejects.toThrow(IdentifiantsIncorrects);
  });
  it("fait remonter une autre erreur du serveur", async () => {
    await expect(seConnecter(faux({ message: "panne" }), "a@b.fr", "x")).rejects.toThrow(ErreurDonnees);
  });
});

describe("choisirMotDePasse", () => {
  it("enregistre le mot de passe et le note dans le profil", async () => {
    const sb = faux();
    await choisirMotDePasse(sb, "abcd1234", "abcd1234");
    expect(sb.auth.updateUser).toHaveBeenCalledWith({ password: "abcd1234", data: { mot_de_passe_choisi: true } });
  });
  it("n'appelle pas le serveur si la saisie est fausse", async () => {
    const sb = faux();
    await expect(choisirMotDePasse(sb, "abc", "abc")).rejects.toThrow(MotDePasseTropCourt);
    expect(sb.auth.updateUser).not.toHaveBeenCalled();
  });
  it("fait remonter le refus du serveur", async () => {
    await expect(choisirMotDePasse(faux({ message: "trop faible" }), "abcd1234", "abcd1234")).rejects.toThrow("trop faible");
  });
});
