import { useEffect, useState } from "react";

function useMatchMedia(query, fallback = false) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return fallback;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mql = window.matchMedia(query);
    const handler = (event) => setMatches(event.matches);
    setMatches(mql.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

export const usePrefersReducedMotion = () =>
  useMatchMedia("(prefers-reduced-motion: reduce)");

export const useIsMobile = () => useMatchMedia("(max-width: 767px)");
export const useIsTablet = () => useMatchMedia("(max-width: 1023px)");
export const useUsePointerFine = () => useMatchMedia("(hover: hover) and (pointer: fine)");
