import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../theme.css";
import App from "../App.jsx";
import { clientDemo } from "./clientDemo.js";

createRoot(document.getElementById("racine")).render(
  <StrictMode><App supabase={clientDemo()} retour={window.location.origin} /></StrictMode>,
);
