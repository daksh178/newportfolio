import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Compass, PenTool, Code2, Rocket } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import { PROCESS } from "../../utils/constants.js";
import { gsap, EASE, prefersReducedMotion } from "../../utils/animations.js";

const icons = [Compass, PenTool, Code2, Rocket];

export default function Process() {
  const wrap = useRef(null);
  const connector = useRef(null);

  useEffect(() => {
    const scope = wrap.current;
    if (!scope) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(scope.querySelectorAll("[data-step]"), { opacity: 1, y: 0 });
      gsap.set(connector.current, { scaleX: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        connector.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: scope,
            start: "top 78%",
            end: "bottom 65%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray("[data-step]").forEach((step, index) => {
        gsap.from(step, {
          opacity: 0,
          y: 28,
          duration: 0.75,
          delay: index * 0.05,
          ease: EASE.out,
          scrollTrigger: { trigger: step, start: "top 88%" },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="border-t border-line bg-bg-alt/40 py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Process"
          title="From Concept to Production."
          description="The same four steps on every project — whether it is a marketing site or a live trading platform."
        />

        <div ref={wrap} className="relative mt-8 lg:mt-10">
          {/* desktop connector */}
          <div
            className="absolute left-7 right-0 top-7 hidden h-px -translate-y-1/2 bg-line lg:block"
            aria-hidden="true"
          >
            <div
              ref={connector}
              className="h-px w-full origin-left bg-accent"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS.map((step, index) => {
              const Icon = icons[index] || Compass;
              return (
                <li
                  key={step.step}
                  data-step
                  className="relative flex flex-col lg:items-start"
                >
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-5">
                    <span className="relative z-10 flex h-14 w-14 flex-none items-center justify-center rounded-full border border-line bg-bg text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="lg:pl-0">
                      <span className="font-mono text-[0.68rem] tracking-[0.2em] text-muted">
                        {step.step}
                      </span>
                      <h3 className="mt-1 font-display text-[1.2rem] font-semibold tracking-tight text-ink">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-4 text-[0.9rem] font-medium leading-relaxed text-ink/90">
                    {step.description}
                  </p>
                  <p className="mt-2 max-w-xs text-[0.85rem] leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 border-t border-line pt-6"
        >
          <p className="max-w-2xl text-[0.9rem] leading-relaxed text-muted">
            Every step is documented as it happens — component decisions, API contracts and
            deployment notes — so the handover at the end is never a mystery.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
