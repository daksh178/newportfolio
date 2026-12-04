import { useEffect, useRef } from "react";
import { gsap, EASE, prefersReducedMotion } from "../../utils/animations.js";
import { cn } from "../../utils/cn.js";

/** Line-by-line / word-by-word masked text reveal. */
export default function TextReveal({
  text,
  as: Tag = "h1",
  className,
  delay = 0,
  split = "word",
  stagger = 0.06,
  accentWords = [],
  accentClass = "text-accent",
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const parts = node.querySelectorAll("[data-part]");

    if (prefersReducedMotion() || parts.length === 0) {
      gsap.set(parts, { y: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(parts, { yPercent: 108, opacity: 0 });
      gsap.to(parts, {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: EASE.expo,
        delay,
        stagger,
      });
    }, node);

    return () => ctx.revert();
  }, [delay, stagger, text]);

  const content =
    split === "word"
      ? text.split(" ").map((word, index) => {
          const isAccent = accentWords.includes(word.replace(/[.,]/g, ""));
          return (
            <span
              key={`${word}-${index}`}
              className="inline-block overflow-hidden pb-[0.12em] align-bottom"
            >
              <span
                data-part
                className={`inline-block will-change-transform ${isAccent ? accentClass : ""}`}
              >
                {word}&nbsp;
              </span>
            </span>
          );
        })
      : text.split("\n").map((line, index) => (
          <span key={index} className="block overflow-hidden">
            <span data-part className="block will-change-transform">
              {line}
            </span>
          </span>
        ));

  return (
    <Tag ref={ref} className={cn("text-balance", className)} {...rest}>
      {content}
    </Tag>
  );
}
