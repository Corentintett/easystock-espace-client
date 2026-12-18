import { describe, expect, it } from "vitest";
import { fauxSupabase } from "./fauxSupabase.js";

describe("fauxSupabase", () => {
  it("rend la table entière et note les appels", async () => {
    const sb = fauxSupabase({ tables: { t: [{ id: 1 }, { id: 2 }] } });
    expect((await sb.from("t").select("*").eq("id", 1)).data).toHaveLength(2);
    expect(sb.appels[0].chaine.appels).toContainEqual(["eq", "id", 1]);
  });
  it("applique les égalités en mode filtrer", async () => {
    const sb = fauxSupabase({ tables: { t: [{ id: 1 }, { id: 2 }] }, filtrer: true });
    expect((await sb.from("t").select("*").eq("id", 2).single()).data).toEqual({ id: 2 });
    expect((await sb.from("t").select("*").neq("id", 2)).data).toEqual([{ id: 1 }]);
  });
  it("rend l'erreur demandée", async () => {
    const sb = fauxSupabase({ erreurs: { f: { message: "panne" } } });
    expect((await sb.rpc("f")).error.message).toBe("panne");
  });
});

describe("fauxSupabase, pour la démo", () => {
  it("applique « in » en mode filtrer", async () => {
    const sb = fauxSupabase({ tables: { t: [{ p: "A" }, { p: "B" }] }, filtrer: true });
    expect((await sb.from("t").select("*").in("p", ["B"])).data).toEqual([{ p: "B" }]);
  });
  it("relit un fichier déposé quand on le garde, sinon donne le lien par défaut", async () => {
    const sb = fauxSupabase({ garder: (f) => `local:${f.name}`, lienParDefaut: () => "image-type" });
    await sb.storage.from("b").upload("e/x.jpg", { name: "x.jpg" });
    expect((await sb.storage.from("b").createSignedUrl("e/x.jpg")).data.signedUrl).toBe("local:x.jpg");
    expect((await sb.storage.from("b").createSignedUrl("e/autre.jpg")).data.signedUrl).toBe("image-type");
  });
});
