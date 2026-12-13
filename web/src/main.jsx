import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./theme.css";
import App from "./App.jsx";
import { creerClient } from "./donnees/client.js";

const racine = createRoot(document.getElementById("racine"));
try {
  const supabase = creerClient(import.meta.env);
  racine.render(<StrictMode><App supabase={supabase} retour={window.location.origin} /></StrictMode>);
} catch (erreur) {
  racine.render(<p role="alert" className="carte erreur">{erreur.message}</p>);
}
