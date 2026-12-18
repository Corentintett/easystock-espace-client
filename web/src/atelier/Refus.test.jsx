import { expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Refus from "./Refus.jsx";
import { fauxSupabase } from "../test/fauxSupabase.js";

it("refuse avec un motif obligatoire", async () => {
  const sb = fauxSupabase();
  const recharger = vi.fn();
  render(<Refus supabase={sb} preparation={{ id: "p1" }} recharger={recharger} />);
  expect(screen.getByText("Refuser")).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Motif, lu par le client"), { target: { value: "Hors créneau" } });
  fireEvent.click(screen.getByText("Refuser"));
  await waitFor(() => expect(recharger).toHaveBeenCalled());
  expect(sb.appels[0].args).toEqual({ p_preparation: "p1", p_motif: "Hors créneau" });
});
