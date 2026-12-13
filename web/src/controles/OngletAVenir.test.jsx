import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import OngletAVenir from "./OngletAVenir.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

it("tient sur un parc vide", async () => {
  render(<OngletAVenir supabase={fauxSupabase()} espaceId="e1" />);
  expect(await screen.findByText(/Importez votre flotte/)).toBeInTheDocument();
});
