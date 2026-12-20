import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../theme.css";
import App from "../App.jsx";
import BasculeDemo from "./BasculeDemo.jsx";
import { clientDemo } from "./clientDemo.js";
import { creerJeuDemo } from "./jeuDemo.js";
import { avecServices, servicesDemandes } from "./servicesDemo.js";

// ?vue=atelier ouvre la démo côté EasyStock ; sinon, côté client.
// ?services=preparation ouvre un espace sans contrôle SIV.
const utilisateur = new URLSearchParams(window.location.search).get("vue") === "atelier" ? "atelier" : "demo";
const jeu = avecServices(creerJeuDemo(), servicesDemandes(window.location.search));
const supabase = clientDemo(jeu, utilisateur);

createRoot(document.getElementById("racine")).render(
  <StrictMode><App supabase={supabase} retour={window.location.origin} /><BasculeDemo utilisateur={utilisateur} /></StrictMode>,
);
