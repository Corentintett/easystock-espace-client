// Test d'intégration : demande du client → atelier (planifier, commencer, 7 photos,
// valider, facturer) → rapport photo et facture côté client. Jeu de démo figé,
// partagé entre la session du client et celle de l'opérateur.
import { describe, expect, it } from "vitest";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import App from "./App.jsx";
import { clientDemo } from "./demo/clientDemo.js";
import { creerJeuDemo } from "./demo/jeuDemo.js";
import { VUES_OBLIGATOIRES, vue } from "./preparations/libelles.js";

const jeu = creerJeuDemo(new Date("2026-12-18T10:00:00Z"));
const aller = (ancre) => act(() => { window.location.hash = ancre; window.dispatchEvent(new HashChangeEvent("hashchange")); });
const ouvrir = (utilisateur, ancre) => { window.location.hash = ancre; return render(<App supabase={clientDemo(jeu, utilisateur)} retour="https://x" />); };
const saisir = (libelle, valeur) => fireEvent.change(screen.getByLabelText(libelle), { target: { value: valeur } });
const photo = (nom) => ({ target: { files: [new File(["jpeg"], nom, { type: "image/jpeg" })] } });

async function demanderCoteClient() {
  const { unmount } = ouvrir("demo", "#/preparations");
  await screen.findByText("Demander une préparation");
  saisir("Plaque", "hf 230 lp");
  saisir("Lieu", "Flins, allée E");
  fireEvent.click(screen.getByText("Envoyer la demande"));
  await screen.findByRole("link", { name: "Suivre la demande" });
  unmount();
  return jeu.tables.preparations[0].id;
}

async function preparerCoteAtelier(id) {
  const { unmount } = ouvrir("atelier", "#/atelier");
  expect(await screen.findByRole("link", { name: /HF-230-LP/ })).toBeInTheDocument();
  aller(`#/atelier-preparation/${id}`);
  fireEvent.click(await screen.findByText("Planifier"));
  fireEvent.click(await screen.findByText("Commencer la préparation"));
  await screen.findByText("Photos de fin de préparation");
  for (const v of VUES_OBLIGATOIRES) {
    fireEvent.change(screen.getByLabelText(new RegExp(`^${vue(v)}`)), photo(`${v}.jpg`));
    await waitFor(() => expect(screen.getAllByText(/Déposée à/).length).toBeGreaterThan(VUES_OBLIGATOIRES.indexOf(v)));
  }
  await waitFor(() => expect(screen.getByText("Valider la préparation")).toBeEnabled());
  fireEvent.click(screen.getByText("Valider la préparation"));
  expect(await screen.findByText(/Préparation faite le/)).toBeInTheDocument();
  return unmount;
}

async function facturerCoteAtelier() {
  aller("#/atelier-factures");
  await screen.findByText("Déposer une facture");
  saisir("Espace client", "espace-demo");
  saisir("Numéro", "F-TEST-1");
  saisir("Montant HT (€)", "90");
  saisir("Montant TTC (€)", "108");
  fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [new File(["%PDF"], "f.pdf", { type: "application/pdf" })] } });
  fireEvent.click(await screen.findByLabelText(/HF-230-LP/));
  fireEvent.click(screen.getByText("Déposer la facture"));
  expect(await screen.findByText("Facture déposée.")).toBeInTheDocument();
  const ligne = within((await screen.findByText("F-TEST-1")).closest("tr"));
  fireEvent.change(ligne.getByLabelText("Lien de paiement Stripe"), { target: { value: "https://buy.stripe.com/test_F1" } });
  fireEvent.click(ligne.getByText("Enregistrer le lien"));
  await waitFor(() => expect(jeu.tables.factures[0].lien_paiement).toBe("https://buy.stripe.com/test_F1"));
}

describe("Préparation, de la demande au rapport facturé", () => {
  it("suit tout le parcours entre le client et EasyStock", async () => {
    const id = await demanderCoteClient();
    expect(jeu.tables.preparations[0]).toMatchObject({ plaque: "HF-230-LP", statut: "demandee", lieu: "Flins, allée E" });
    const fermerAtelier = await preparerCoteAtelier(id);
    await facturerCoteAtelier();
    fermerAtelier();
    ouvrir("demo", `#/preparation/${id}`);
    expect(await screen.findByText(/Préparation faite le/)).toBeInTheDocument();
    expect(screen.getByRole("note")).toHaveTextContent("EasyStock n'a pas la garde du véhicule");
    expect(await screen.findByAltText("Compteur")).toBeInTheDocument();
    expect(screen.getByText("Facture F-TEST-1")).toBeInTheDocument();
    aller("#/factures");
    const facture = within((await screen.findByText("F-TEST-1")).closest("tr"));
    expect(facture.getByRole("link", { name: "Payer" })).toHaveAttribute("href", "https://buy.stripe.com/test_F1");
  });
});
