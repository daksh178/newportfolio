import { useCallback, useRef } from "react";
import { usePrefersReducedMotion } from "./useEnvironment.js";

/** Subtle pointer-driven 3D tilt for cards. Disabled for touch + reduced motion. */
export function useTilt({ max = 6, scale = 1.008 } = {}) {
  const ref = useRef(null);
  const reduced = usePrefersReducedMotion();

  const onPointerMove = useCallback(
    (event) => {
      const node = ref.current;
      if (!node || reduced || event.pointerType === "touch") return;
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.transform = `perspective(1000px) rotateX(${(-py * max).toFixed(
        2
      )}deg) rotateY(${(px * max).toFixed(2)}deg) scale(${scale})`;
    },
    [max, scale, reduced]
  );

  const onPointerLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
  }, []);

  return { ref, onPointerMove, onPointerLeave, isActive: !reduced };
}
