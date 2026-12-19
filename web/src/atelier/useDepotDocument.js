import { useState } from "react";
import useAction from "../commun/useAction.js";
import { deposerDocument } from "../donnees/documents.api.js";
import { dateDuJour } from "../commun/formats.js";

export const documentVide = () => ({ espaceId: "", type: "contrat", titre: "", dateDocument: dateDuJour(), fichier: null });

export function documentComplet(s) {
  return Boolean(s.espaceId && s.type && s.titre.trim() && s.dateDocument && s.fichier);
}

export default function useDepotDocument(supabase, onDepose) {
  const [saisie, setSaisie] = useState(documentVide);
  const [etat, deposer] = useAction(() => deposerDocument(supabase, saisie), () => { setSaisie(documentVide()); onDepose(); });
  const changer = (cle) => (e) => setSaisie((s) => ({ ...s, [cle]: e.target.value }));
  const choisirFichier = (e) => setSaisie((s) => ({ ...s, fichier: e.target.files?.[0] ?? null }));
  return { saisie, changer, choisirFichier, etat, deposer, complet: documentComplet(saisie) };
}
