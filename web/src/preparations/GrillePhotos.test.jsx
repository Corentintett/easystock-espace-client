import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import GrillePhotos from "./GrillePhotos.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

describe("GrillePhotos", () => {
  it("montre chaque photo horodatée, avec l'heure serveur et l'heure de prise", async () => {
    const photos = [{ id: "1", vue: "compteur", chemin: "e/v/c.jpg", deposee_le: "2026-12-18T09:12:00Z", prise_le: "2026-12-18T09:10:00Z" }];
    render(<GrillePhotos supabase={fauxSupabase()} photos={photos} />);
    expect(await screen.findByAltText("Compteur")).toHaveAttribute("src", "https://signe/e/v/c.jpg");
    expect(screen.getByText(/Déposée le 18\/12\/2026 à 10 h 12/)).toBeInTheDocument();
    expect(screen.getByText(/prise à 10 h 10/)).toBeInTheDocument();
  });
  it("ne montre rien sans photo", () => {
    const { container } = render(<GrillePhotos supabase={fauxSupabase()} photos={[]} />);
    expect(container).toBeEmptyDOMElement();
  });
});
