import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import ProjectVisual from "../common/ProjectVisual.jsx";
import { VISUAL_NOTE } from "../../data/projects.js";

/** Responsive gallery with an accessible lightbox. */
export default function ProjectGallery({ project }) {
  const [active, setActive] = useState(null);
  const shots = project.screenshots || [];

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((prev) => ((prev ?? 0) + 1) % shots.length);
      if (event.key === "ArrowLeft")
        setActive((prev) => ((prev ?? 0) - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, shots.length]);

  if (shots.length === 0) return null;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:gap-8">
        {shots.map((shot, index) => (
          <motion.figure
            key={`${shot.caption}-${index}`}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="group relative"
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              className="block w-full text-left focus:outline-none"
              aria-label={`Expand: ${shot.caption}`}
            >
              <div className="overflow-hidden border border-line">
                <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]">
                  <ProjectVisual
                    layout={shot.layout}
                    accent={project.visual?.accent}
                    image={shot.image}
                    imageSurface={shot.imageSurface}
                    ratio={shot.image ? "aspect-[21/10]" : "aspect-[16/9]"}
                    label={`${project.title} — ${shot.caption}`}
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <span className="text-[0.85rem] font-medium text-ink">{shot.caption}</span>
                <span className="flex items-center gap-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                  {String(index + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
                  <Maximize2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                </span>
              </figcaption>
            </button>
            {shot.url && (
              <a
                href={shot.url}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent transition-colors hover:text-ink"
              >
                {shot.linkLabel || shot.url}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </motion.figure>
        ))}
      </div>

      {shots.some((shot) => !shot.image) && (
        <p className="border-l-2 border-accent/40 pl-4 text-[0.8rem] leading-relaxed text-muted">
          {VISUAL_NOTE}
        </p>
      )}

      <AnimatePresence>
        {active !== null && shots[active] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={shots[active].caption}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <ProjectVisual
                layout={shots[active].layout}
                accent={project.visual?.accent}
                image={shots[active].image}
                imageSurface={shots[active].imageSurface}
                ratio={shots[active].image ? "aspect-[21/10]" : "aspect-[16/10]"}
                label={`${project.title} — ${shots[active].caption}`}
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <p className="text-[0.85rem] font-medium text-white/90">
                    {shots[active].caption}
                  </p>
                  {shots[active].url && (
                    <a
                      href={shots[active].url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-[4px] border border-white/25 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-white/90 transition-colors hover:border-white hover:text-white"
                    >
                      {shots[active].linkLabel || "Open live"}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActive((prev) => ((prev ?? 0) - 1 + shots.length) % shots.length)
                    }
                    className="rounded-[4px] border border-white/25 px-3 py-1.5 text-[0.75rem] text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setActive((prev) => ((prev ?? 0) + 1) % shots.length)}
                    className="rounded-[4px] border border-white/25 px-3 py-1.5 text-[0.75rem] text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    Next
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute -top-12 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
                aria-label="Close gallery"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
