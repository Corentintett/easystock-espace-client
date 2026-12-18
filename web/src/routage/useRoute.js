import { useEffect, useState } from "react";
import { lireRoute, PAGES } from "./route.js";

export default function useRoute(pages = PAGES) {
  const [route, setRoute] = useState(() => lireRoute(window.location.hash, pages));
  useEffect(() => {
    const suivre = () => setRoute(lireRoute(window.location.hash, pages));
    window.addEventListener("hashchange", suivre);
    return () => window.removeEventListener("hashchange", suivre);
  }, [pages]);
  return route;
}
