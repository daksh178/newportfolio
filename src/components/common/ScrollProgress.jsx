import { motion, useScroll, useSpring } from "framer-motion";
import { usePrefersReducedMotion } from "../../hooks/useEnvironment.js";

/** Slim reading-progress bar pinned under the navigation. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = usePrefersReducedMotion();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.2 });

  if (reduced) return null;

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed inset-x-0 top-[95px] z-50 h-[2px] origin-left bg-accent"
    />
  );
}
