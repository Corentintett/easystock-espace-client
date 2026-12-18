import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import EspaceClient from "./EspaceClient.jsx";
import { fauxSupabase } from "./test/fauxSupabase.js";

const membre = { id: "m1", role: "lecture", nom: "DAF", espace: { id: "e1", nom: "Loueur Démo SAS" } };

describe("EspaceClient", () => {
  it("ouvre le premier espace de la personne", async () => {
    window.location.hash = "#/";
    const sb = fauxSupabase({ tables: { membres: [membre], alertes: [] }, rpc: { espace_synthese: { nouvelles: 0, papiers: {} } } });
    render(<EspaceClient supabase={sb} user={{ id: "u1", email: "daf@demo.fr" }} />);
    expect(await screen.findByText("Rien de neuf à traiter")).toBeInTheDocument();
    expect(sb.appels.find((a) => a.rpc === "visite_noter").args).toEqual({ p_espace: "e1" });
  });
  it("montre l'erreur si les espaces ne se lisent pas", async () => {
    render(<EspaceClient supabase={fauxSupabase({ erreurs: { membres: { message: "panne" } } })} user={{ id: "u1" }} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("panne");
  });
});

describe("EspaceClient, côté EasyStock", () => {
  it("ouvre l'atelier pour un opérateur, sans noter de visite", async () => {
    window.location.hash = "#/";
    const sb = fauxSupabase({ tables: { membres: [], operateurs: [{ nom: "Corentin" }], preparations: [] } });
    render(<EspaceClient supabase={sb} user={{ id: "u9", email: "atelier@easystock.fr" }} />);
    expect(await screen.findByText("Bonjour Corentin")).toBeInTheDocument();
    expect(sb.appels.some((a) => a.rpc === "visite_noter")).toBe(false);
  });
});
