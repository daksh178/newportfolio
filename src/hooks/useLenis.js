import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../utils/animations.js";

/** Global smooth-scroll driver. Falls back to native scrolling when reduced
 *  motion is requested or when Lenis is unavailable. */
export function useLenis(enabled = true) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return undefined;

    let lenis;
    try {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
    } catch (err) {
      return undefined;
    }

    lenisRef.current = lenis;

    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    // Expose for programmatic scrolling (navigation, page transitions).
    window.__lenis = lenis;

    return () => {
      cancelAnimationFrame(frame);
      lenis.off("scroll", onScroll);
      lenis.destroy();
      window.__lenis = null;
      lenisRef.current = null;
    };
  }, [enabled]);

  return lenisRef;
}

export function scrollToTop(instant = false) {
  const lenis = typeof window !== "undefined" ? window.__lenis : null;
  if (lenis) {
    lenis.scrollTo(0, { immediate: instant });
  } else if (typeof window !== "undefined") {
    window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
  }
}
