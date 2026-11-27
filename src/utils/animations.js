import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Shared easing curves — consistent, calm motion. */
export const EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  expo: "expo.out",
  soft: "power1.inOut",
};

export const DURATION = {
  fast: 0.45,
  base: 0.75,
  slow: 1.1,
};

/** GSAP defaults applied to every tween created through this helper. */
export const defaults = { ease: EASE.out, duration: DURATION.base };

/** Register a ScrollTrigger scoped to a component and return a cleanup fn. */
export function useGsapContext(fn, scopeRef, deps = []) {
  // Small wrapper so components can build ScrollTriggers with automatic cleanup.
  if (typeof window === "undefined") return () => {};
  const ctx = gsap.context(fn, scopeRef);
  return () => ctx.revert();
}

export { gsap, ScrollTrigger };

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchLike() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: none)").matches;
}

export function supportsWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch (err) {
    return false;
  }
}
