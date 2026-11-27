import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from "../../utils/animations.js";
import { cn } from "../../utils/cn.js";

/**
 * GSAP + ScrollTrigger reveal. Reverts its own context on unmount so triggers
 * never leak between routes.
 */
export default function ScrollReveal({
  children,
  className,
  y = 26,
  delay = 0,
  stagger = 0.09,
  selector = "[data-reveal]",
  once = true,
  as: Tag = "div",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const scope = ref.current;
    if (!scope) return undefined;

    const items = selector ? scope.querySelectorAll(selector) : [scope];

    if (prefersReducedMotion() || items.length === 0) {
      gsap.set(items, { opacity: 1, y: 0, clearProps: "transform" });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: EASE.out,
        delay,
        stagger,
        scrollTrigger: {
          trigger: scope,
          start: "top 88%",
          toggleActions: once ? "play none none none" : "play none none reverse",
        },
        onComplete: () => gsap.set(items, { clearProps: "transform" }),
      });
    }, scope);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [y, delay, stagger, selector, once]);

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
