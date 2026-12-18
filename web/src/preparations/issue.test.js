import { describe, expect, it } from "vitest";
import { issueDe, mentionGarde } from "./issue.js";

const base = { operateur: "Corentin", cloturee_le: "2026-12-18T09:12:00Z", planifiee_le: "2026-12-19", souhaitee_le: "2026-12-20" };

describe("issueDe", () => {
  it("dit quand et par qui la préparation a été faite", () => {
    expect(issueDe({ ...base, statut: "faite" })).toEqual({ ton: "succes", titre: "Préparation faite le 18/12/2026 à 10 h 12", texte: "Par Corentin, EasyStock." });
  });
  it("dit pourquoi elle n'a pas été réalisée, et qu'elle n'est pas facturée", () => {
    const issue = issueDe({ ...base, statut: "non_realisee", motif_non_realisation: "cle_indisponible", motif: "Boîte à clés vide" });
    expect(issue.titre).toBe("Clé indisponible au passage du 18/12/2026 à 10 h 12");
    expect(issue.texte).toBe("Boîte à clés vide. Ce passage n'est pas facturé ; vous pouvez redemander la préparation.");
  });
  it("donne le motif d'un refus", () => {
    expect(issueDe({ ...base, statut: "refusee", motif: "Hors créneau" }).titre).toBe("Demande refusée : Hors créneau");
  });
  it("décrit les étapes en cours", () => {
    expect(issueDe({ ...base, statut: "planifiee" }).titre).toBe("Passage prévu le 19/12/2026");
    expect(issueDe({ ...base, statut: "demandee" }).titre).toBe("Demande reçue, pour le 20/12/2026");
    expect(issueDe({ ...base, statut: "en_cours" }).titre).toBe("Préparation en cours");
    expect(issueDe({ ...base, statut: "annulee" }).titre).toBe("Demande annulée le 18/12/2026");
  });
  it("refuse un statut inconnu", () => expect(() => issueDe({ statut: "perdue" })).toThrow(/inconnu/));
});

describe("mentionGarde", () => {
  it("borne la preuve à l'heure du constat", () => {
    expect(mentionGarde("2026-12-18T09:12:00Z")).toBe("Ces photos montrent l'état du véhicule le 18/12/2026 à 10 h 12, au moment du constat. "
      + "EasyStock n'a pas la garde du véhicule : rien n'est garanti après cette heure, le véhicule pouvant être déplacé ou utilisé par vos équipes.");
  });
  it("ne dit rien sans heure", () => expect(mentionGarde(null)).toBeNull());
});
