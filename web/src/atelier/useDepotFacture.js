import { useState } from "react";
import useAction from "../commun/useAction.js";
import { deposerFacture } from "../donnees/factures.api.js";
import { dateDuJour } from "../commun/formats.js";

export const factureVide = () => ({ espaceId: "", numero: "", emiseLe: dateDuJour(), montantHt: "", montantTtc: "", fichier: null, preparations: [] });

export function factureComplete(s) {
  const ht = Number(s.montantHt);
  const ttc = Number(s.montantTtc);
  return Boolean(s.espaceId && s.numero.trim() && s.emiseLe && s.fichier && ht > 0 && ttc >= ht);
}

export default function useDepotFacture(supabase, onDepose) {
  const [saisie, setSaisie] = useState(factureVide);
  const [etat, deposer] = useAction(() => deposerFacture(supabase, saisie), () => { setSaisie(factureVide()); onDepose(); });
  const changer = (cle) => (e) => setSaisie((s) => ({ ...s, [cle]: e.target.value, ...(cle === "espaceId" && { preparations: [] }) }));
  const choisirFichier = (e) => setSaisie((s) => ({ ...s, fichier: e.target.files?.[0] ?? null }));
  const basculer = (id) => setSaisie((s) => ({ ...s, preparations: s.preparations.includes(id)
    ? s.preparations.filter((p) => p !== id) : [...s.preparations, id] }));
  return { saisie, changer, choisirFichier, basculer, etat, deposer, complete: factureComplete(saisie) };
}
