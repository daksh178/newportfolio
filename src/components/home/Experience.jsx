import { useEffect, useRef } from "react";
import { Briefcase, ChevronRight, MapPin } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Button from "../common/Button.jsx";
import { experience } from "../../data/experience.js";
import { gsap, EASE, prefersReducedMotion } from "../../utils/animations.js";
import { cn } from "../../utils/cn.js";

export default function Experience() {
  const wrap = useRef(null);
  const line = useRef(null);

  useEffect(() => {
    const scope = wrap.current;
    if (!scope) return undefined;

    if (prefersReducedMotion()) {
      gsap.set(scope.querySelectorAll("[data-item]"), { opacity: 1, y: 0 });
      gsap.set(line.current, { scaleY: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: scope,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.5,
          },
        }
      );

      gsap.utils.toArray("[data-item]").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 34,
          duration: 0.8,
          ease: EASE.out,
          scrollTrigger: { trigger: item, start: "top 86%" },
        });
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="border-t border-line py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="My Professional Journey."
          description="Two roles, one throughline: shipping interfaces that people rely on every day."
        />

        <div ref={wrap} className="relative mt-8 lg:mt-10">
          {/* rail */}
          <div className="absolute left-[7px] top-2 h-full w-px bg-line sm:left-[11px]" aria-hidden="true">
            <div
              ref={line}
              className="h-full w-px origin-top bg-accent"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <ol className="space-y-10 lg:space-y-14">
            {experience.map((job) => (
              <li key={job.id} data-item className="relative pl-10 sm:pl-16">
                <span
                  className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-bg bg-accent sm:left-1 sm:h-[23px] sm:w-[23px]"
                  aria-hidden="true"
                >
                  <Briefcase className="hidden h-3 w-3 text-white sm:block" />
                </span>

                <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-accent">
                        {job.period}
                      </span>
                      {job.isCurrent && (
                        <span className="rounded-[3px] border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-accent">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-[1.3rem] font-semibold leading-snug tracking-tight text-ink sm:text-[1.6rem]">
                      {job.role}
                    </h3>
                    <p className="mt-1.5 text-[0.95rem] font-medium text-muted">{job.company}</p>
                    <p className="mt-1 flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      {job.location}
                    </p>
                    <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-muted">
                      {job.summary}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "border-l-2 border-line pl-5 sm:pl-6",
                      job.isCurrent && "border-accent/40"
                    )}
                  >
                    <p className="label-mono">What I do / did</p>
                    <ul className="mt-4 space-y-3">
                      {job.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3">
                          <ChevronRight
                            className="mt-[3px] h-3.5 w-3.5 flex-none text-accent"
                            aria-hidden="true"
                          />
                          <span className="text-[0.9rem] leading-relaxed text-muted">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 pl-10 sm:pl-16">
            <Button to="/about" variant="secondary" withArrow>
              Full Background
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
