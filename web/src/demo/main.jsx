import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../theme.css";
import App from "../App.jsx";
import BasculeDemo from "./BasculeDemo.jsx";
import { clientDemo } from "./clientDemo.js";

// ?vue=atelier ouvre la démo côté EasyStock ; sinon, côté client.
const utilisateur = new URLSearchParams(window.location.search).get("vue") === "atelier" ? "atelier" : "demo";
const supabase = clientDemo(undefined, utilisateur);

createRoot(document.getElementById("racine")).render(
  <StrictMode><App supabase={supabase} retour={window.location.origin} /><BasculeDemo utilisateur={utilisateur} /></StrictMode>,
);
