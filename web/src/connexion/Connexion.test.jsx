import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Connexion from "./Connexion.jsx";

const remplir = (label, valeur) => fireEvent.change(screen.getByLabelText(label), { target: { value: valeur } });
const fauxClient = ({ otp = null, mdp = null } = {}) => ({ auth: {
  signInWithOtp: vi.fn().mockResolvedValue({ error: otp }),
  signInWithPassword: vi.fn().mockResolvedValue({ data: {}, error: mdp }),
} });

describe("Connexion", () => {
  it("connecte avec l'adresse et le mot de passe", async () => {
    const sb = fauxClient();
    render(<Connexion supabase={sb} retour="https://x" />);
    remplir("Adresse mail", "camille@demo.fr");
    remplir("Mot de passe", "secret123");
    fireEvent.click(screen.getByText("Se connecter"));
    await vi.waitFor(() => expect(sb.auth.signInWithPassword).toHaveBeenCalledWith({ email: "camille@demo.fr", password: "secret123" }));
  });
  it("dit quand le mot de passe est refusé", async () => {
    render(<Connexion supabase={fauxClient({ mdp: { message: "Invalid login credentials" } })} retour="https://x" />);
    remplir("Adresse mail", "camille@demo.fr");
    remplir("Mot de passe", "faux");
    fireEvent.click(screen.getByText("Se connecter"));
    expect(await screen.findByRole("alert")).toHaveTextContent("mot de passe");
  });
  it("envoie un lien pour la première connexion ou un oubli", async () => {
    const sb = fauxClient();
    render(<Connexion supabase={sb} retour="https://x" />);
    remplir("Adresse mail", "camille@demo.fr");
    fireEvent.click(screen.getByText("Recevoir un lien de connexion"));
    expect(await screen.findByRole("status")).toHaveTextContent("camille@demo.fr");
    expect(sb.auth.signInWithOtp).toHaveBeenCalled();
  });
  it("signale une adresse invalide", async () => {
    render(<Connexion supabase={fauxClient()} retour="https://x" />);
    remplir("Adresse mail", "camille");
    fireEvent.click(screen.getByText("Recevoir un lien de connexion"));
    expect(await screen.findByRole("alert")).toHaveTextContent("n'est pas valide");
  });
});
