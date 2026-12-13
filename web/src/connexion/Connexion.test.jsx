import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import Connexion from "./Connexion.jsx";

const remplir = (valeur) => fireEvent.change(screen.getByLabelText("Adresse mail"), { target: { value: valeur } });
const envoyer = () => fireEvent.click(screen.getByText("Recevoir mon lien de connexion"));
const fauxClient = (error = null) => ({ auth: { signInWithOtp: vi.fn().mockResolvedValue({ error }) } });

describe("Connexion", () => {
  it("envoie le lien et le dit", async () => {
    const sb = fauxClient();
    render(<Connexion supabase={sb} retour="https://x" />);
    remplir("camille@demo.fr");
    envoyer();
    expect(await screen.findByRole("status")).toHaveTextContent("camille@demo.fr");
    expect(sb.auth.signInWithOtp).toHaveBeenCalled();
  });
  it("signale une adresse invalide", async () => {
    render(<Connexion supabase={fauxClient()} retour="https://x" />);
    remplir("camille");
    envoyer();
    expect(await screen.findByRole("alert")).toHaveTextContent("n'est pas valide");
  });
  it("affiche l'erreur du serveur", async () => {
    render(<Connexion supabase={fauxClient({ message: "Trop de demandes" })} retour="https://x" />);
    remplir("camille@demo.fr");
    envoyer();
    expect(await screen.findByRole("alert")).toHaveTextContent("Trop de demandes");
  });
});
