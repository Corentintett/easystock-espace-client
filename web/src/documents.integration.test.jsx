// Test d'intégration : l'opérateur dépose un document dans l'espace d'un client
// depuis l'atelier → l'admin du client le retrouve dans sa rubrique Documents.
// Jeu de démo figé, partagé entre les deux sessions.
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App.jsx";
import { clientDemo } from "./demo/clientDemo.js";
import { creerJeuDemo } from "./demo/jeuDemo.js";

const jeu = creerJeuDemo(new Date("2026-12-18T10:00:00Z"));
const ouvrir = (utilisateur, ancre) => { window.location.hash = ancre; return render(<App supabase={clientDemo(jeu, utilisateur)} retour="https://x" />); };
const saisir = (libelle, valeur) => fireEvent.change(screen.getByLabelText(libelle), { target: { value: valeur } });

async function deposerCoteAtelier() {
  const { unmount } = ouvrir("atelier", "#/atelier-documents");
  await screen.findByText("Déposer un document");
  saisir("Espace client", "espace-demo");
  saisir("Type", "avenant");
  saisir("Titre", "Avenant n° 1 au contrat");
  fireEvent.change(screen.getByLabelText("PDF"), { target: { files: [new File(["%PDF"], "avenant.pdf", { type: "application/pdf" })] } });
  fireEvent.click(screen.getByText("Déposer le document"));
  expect(await screen.findByText("Document déposé.")).toBeInTheDocument();
  expect(await screen.findAllByText("Avenant n° 1 au contrat")).not.toHaveLength(0);
  unmount();
}

describe("Documents, du dépôt par EasyStock à l'espace du client", () => {
  it("montre au client le document que l'opérateur vient de déposer", async () => {
    await deposerCoteAtelier();
    expect(jeu.tables.documents[0]).toMatchObject({ espace_id: "espace-demo", type: "avenant", deposee_par: "Corentin" });
    ouvrir("demo", "#/documents");
    expect(await screen.findByText("Avenant n° 1 au contrat")).toBeInTheDocument();
    expect(screen.getByText("Avenant")).toBeInTheDocument();
    expect(screen.getByText("Contrat de prestation signé")).toBeInTheDocument();
  });
});
