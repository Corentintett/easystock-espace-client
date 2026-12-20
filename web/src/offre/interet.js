// Lien « Je suis intéressé » : un mail prérempli à EasyStock, sans serveur.
import { CONTACT } from "./grille.js";
import { pluriel } from "../commun/formats.js";

export function lienInteret(nomEspace, nombre) {
  const morceaux = ["Contrôle des cartes grises", nomEspace];
  if (nombre) morceaux.push(pluriel(nombre, "véhicule"));
  return `mailto:${CONTACT}?subject=${encodeURIComponent(morceaux.join(" – "))}`;
}
