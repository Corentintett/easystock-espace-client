import { expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import PrisePhotos from "./PrisePhotos.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

it("propose une case par vue obligatoire et compte ce qui manque", () => {
  const photos = [{ id: "1", vue: "avant", deposee_le: "2026-12-18T09:00:00Z" }];
  render(<PrisePhotos supabase={fauxSupabase()} preparation={{ id: "p1" }} photos={photos} recharger={vi.fn()} />);
  expect(screen.getAllByText(/Toucher pour photographier/)).toHaveLength(6);
  expect(screen.getByText(/Il manque : Face arrière/)).toBeInTheDocument();
  expect(screen.getByText("Valider la préparation")).toBeDisabled();
});
