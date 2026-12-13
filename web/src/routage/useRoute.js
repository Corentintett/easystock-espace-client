import { useEffect, useState } from "react";
import { lireRoute } from "./route.js";

export default function useRoute() {
  const [route, setRoute] = useState(() => lireRoute(window.location.hash));
  useEffect(() => {
    const suivre = () => setRoute(lireRoute(window.location.hash));
    window.addEventListener("hashchange", suivre);
    return () => window.removeEventListener("hashchange", suivre);
  }, []);
  return route;
}
