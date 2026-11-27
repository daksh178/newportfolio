import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Hand, Sparkles } from "lucide-react";
import { useIsMobile, usePrefersReducedMotion } from "../hooks/useEnvironment.js";
import { useTheme } from "../hooks/useTheme.js";
import { supportsWebGL } from "../utils/animations.js";
import { cn } from "../utils/cn.js";

const HeroCanvas = lazy(() => import("./HeroCanvas.jsx"));

/** Ambient orbital loading effect shown cleanly while the 3D scene initializes. */
function SceneLoaderEffect({ compact = false, staticOnly = false }) {
  const size = compact ? "h-52 w-52" : "h-72 w-72";

  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      {/* Soft warm radial aura */}
      <div
        className={cn(
          "pointer-events-none absolute rounded-full bg-[radial-gradient(circle,var(--dn-accent-soft)_0%,transparent_70%)] blur-2xl",
          compact ? "h-60 w-60" : "h-80 w-80"
        )}
      />

      <div className={cn("relative flex items-center justify-center", size)}>
        {/* Outer rotating orbit ring */}
        <motion.div
          animate={staticOnly ? undefined : { rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-dashed border-line/90"
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
        </motion.div>

        {/* Inner counter-rotating accent arc */}
        <motion.div
          animate={staticOnly ? undefined : { rotate: -360 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-7 rounded-full border border-line/60 border-t-accent"
        />

        {/* Pulsing inner halo */}
        <motion.div
          animate={staticOnly ? undefined : { scale: [0.92, 1.06, 0.92], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-20 w-20 items-center justify-center rounded-full border border-accent/35 bg-accent-soft/60 backdrop-blur-sm"
        >
          <span className="font-display text-[1.1rem] font-bold tracking-tight text-ink">
            DN
          </span>
        </motion.div>
      </div>

      {!staticOnly && (
        <span className="absolute bottom-6 font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
          Preparing 3D studio
        </span>
      )}
    </div>
  );
}

/**
 * Decides whether and when to mount the WebGL scene.
 * - no WebGL / reduced motion -> static orbital emblem
 * - otherwise mounts the WebGL canvas with an ambient orbital loading effect
 */
export default function SceneLoader({ className }) {
  const { isDark } = useTheme();
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const timerRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [hiFiveTrigger, setHiFiveTrigger] = useState(0);
  const [hiFiveActive, setHiFiveActive] = useState(false);

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!webgl) return undefined;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      setVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "120px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [webgl]);

  const handleHighFive = useCallback(() => {
    setHiFiveActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setHiFiveActive(false);
    }, 2200);
  }, []);

  const triggerFromButton = useCallback(() => {
    setHiFiveTrigger((n) => n + 1);
    handleHighFive();
  }, [handleHighFive]);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  const enabled = webgl && !reduced;

  return (
    <div ref={ref} className={cn("dn-canvas-wrap relative h-full w-full", className)}>
      {enabled ? (
        <Suspense fallback={<SceneLoaderEffect compact={isMobile} />}>
          {visible ? (
            <HeroCanvas
              dark={isDark}
              isMobile={isMobile}
              onHighFive={handleHighFive}
              hiFiveTrigger={hiFiveTrigger}
              onReady={handleReady}
            />
          ) : (
            <SceneLoaderEffect compact={isMobile} />
          )}
        </Suspense>
      ) : (
        <SceneLoaderEffect compact={isMobile} staticOnly />
      )}

      {/* Interactive greeting button shown once 3D studio is ready */}
      {enabled && ready && (
        <button
          type="button"
          onClick={triggerFromButton}
          aria-label="Ask Daksh's 3D developer avatar to wave hello"
          className={cn(
            "group absolute right-3 top-3 z-10 flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-left transition-all duration-300 backdrop-blur-sm sm:right-4 sm:top-4",
            hiFiveActive
              ? "scale-105 border-accent bg-accent text-white shadow-[0_12px_30px_-10px_rgba(196,119,82,0.7)]"
              : "border-line bg-surface/85 text-ink hover:border-accent hover:bg-surface"
          )}
        >
          <Hand
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              hiFiveActive ? "rotate-12 scale-110 text-white" : "text-accent group-hover:-rotate-12"
            )}
            aria-hidden="true"
          />
          <span className="font-mono text-[0.64rem] uppercase tracking-[0.16em]">
            {hiFiveActive ? "Hi everyone!" : "Say Hi · Click Daksh"}
          </span>
        </button>
      )}

      {/* Subtle interaction hint aligned cleanly away from Focus chip */}
      {enabled && ready && (
        <div className="pointer-events-none absolute bottom-2 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-line bg-bg/80 px-3 py-1 backdrop-blur-sm lg:flex xl:left-2 xl:translate-x-0">
          <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
            Move cursor to orbit · Click to say hi
          </span>
        </div>
      )}
    </div>
  );
}
