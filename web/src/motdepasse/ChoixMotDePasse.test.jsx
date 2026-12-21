import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import ChoixMotDePasse from "./ChoixMotDePasse.jsx";

const fauxClient = (error = null) => ({ auth: { updateUser: vi.fn().mockResolvedValue({ data: {}, error }) } });
const saisir = (a, b) => {
  fireEvent.change(screen.getByLabelText("Nouveau mot de passe"), { target: { value: a } });
  fireEvent.change(screen.getByLabelText("Confirmez-le"), { target: { value: b } });
  fireEvent.click(screen.getByText("Enregistrer le mot de passe"));
};

describe("ChoixMotDePasse", () => {
  it("se montre tant qu'aucun mot de passe n'est choisi", () => {
    render(<ChoixMotDePasse supabase={fauxClient()} user={{ user_metadata: {} }} />);
    expect(screen.getByText("Choisissez votre mot de passe")).toBeInTheDocument();
  });
  it("reste caché une fois le mot de passe choisi", () => {
    window.location.hash = "#/";
    render(<ChoixMotDePasse supabase={fauxClient()} user={{ user_metadata: { mot_de_passe_choisi: true } }} />);
    expect(screen.queryByText("Choisissez votre mot de passe")).toBeNull();
  });
  it("s'ouvre depuis le lien Mot de passe pour le changer", () => {
    window.location.hash = "#/";
    render(<ChoixMotDePasse supabase={fauxClient()} user={{ user_metadata: { mot_de_passe_choisi: true } }} />);
    act(() => { window.location.hash = "#/mot-de-passe"; window.dispatchEvent(new HashChangeEvent("hashchange")); });
    expect(screen.getByText("Choisissez votre mot de passe")).toBeInTheDocument();
  });
  it("enregistre et le confirme", async () => {
    const sb = fauxClient();
    render(<ChoixMotDePasse supabase={sb} user={{ user_metadata: {} }} />);
    saisir("abcd1234", "abcd1234");
    expect(await screen.findByRole("status")).toHaveTextContent("Mot de passe enregistré");
    expect(sb.auth.updateUser).toHaveBeenCalled();
  });
  it("affiche une saisie refusée", async () => {
    render(<ChoixMotDePasse supabase={fauxClient()} user={{ user_metadata: {} }} />);
    saisir("abc", "abc");
    expect(await screen.findByRole("alert")).toHaveTextContent("8 caractères");
  });
  it("se ferme avec Plus tard", () => {
    window.location.hash = "#/";
    render(<ChoixMotDePasse supabase={fauxClient()} user={{ user_metadata: {} }} />);
    fireEvent.click(screen.getByText("Plus tard"));
    expect(screen.queryByText("Choisissez votre mot de passe")).toBeNull();
  });
});
