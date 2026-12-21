import { useEffect, useState } from "react";

const ANCRE = "#/mot-de-passe";
const demande = () => window.location.hash === ANCRE;

// Ouvert tant qu'aucun mot de passe n'est choisi, ou sur l'ancre #/mot-de-passe.
export default function useOuvertureMotDePasse(dejaChoisi) {
  const [ouvert, setOuvert] = useState(() => !dejaChoisi || demande());
  useEffect(() => {
    const suivre = () => { if (demande()) setOuvert(true); };
    window.addEventListener("hashchange", suivre);
    return () => window.removeEventListener("hashchange", suivre);
  }, []);
  const fermer = () => {
    setOuvert(false);
    if (demande()) window.location.hash = "#/";
  };
  return [ouvert, fermer];
}
