import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import PageTransition from "../components/common/PageTransition.jsx";
import Container from "../components/common/Container.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import Button from "../components/common/Button.jsx";
import Tag from "../components/common/Tag.jsx";
import Process from "../components/home/Process.jsx";
import ContactCTA from "../components/home/ContactCTA.jsx";
import { education, experience, philosophy } from "../data/experience.js";
import { skillCategories } from "../data/skills.js";
import { useSeo } from "../hooks/useSeo.js";
import { SITE, STATS } from "../utils/constants.js";
import { downloadResume } from "../utils/resume.js";
import { gsap, EASE, prefersReducedMotion } from "../utils/animations.js";

function AnimatedStat({ stat, index }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const numeric = parseFloat(stat.value);
    if (Number.isNaN(numeric) || prefersReducedMotion()) {
      node.textContent = stat.value;
      return undefined;
    }
    const suffix = stat.value.replace(/^[\d.]+/, "");
    const decimals = (stat.value.match(/\.(\d+)/) || [, ""])[1].length;
    const state = { value: 0 };
    const tween = gsap.to(state, {
      value: numeric,
      duration: 1.1,
      delay: index * 0.1,
      ease: EASE.out,
      onUpdate: () => {
        const formatted = decimals > 0 ? state.value.toFixed(decimals) : Math.round(state.value);
        node.textContent = `${formatted}${suffix}`;
      },
    });
    return () => tween.kill();
  }, [stat.value, index]);

  return (
    <div className="border-t border-line pt-5">
      <p ref={ref} className="font-display text-[2rem] font-bold leading-none text-ink">
        {stat.value}
      </p>
      <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
        {stat.label}
      </p>
    </div>
  );
}

export default function About() {
  useSeo({
    title: "About",
    description:
      "About Daksh Nandwana — a Frontend Developer from Ahmedabad with 3.5+ years of experience building React.js and Next.js production applications, trading platforms and digital products.",
  });

  return (
    <PageTransition>
      {/* ---------- intro ---------- */}
      <section className="relative border-b border-line py-12 sm:py-14 lg:py-16">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_15%_0%,var(--dn-accent-soft),transparent_70%)]"
          aria-hidden="true"
        />
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="group relative aspect-[4/5] overflow-hidden border border-line bg-bg-alt"
              >
                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                  <span className="font-display text-[5.5rem] font-bold leading-none text-ink/[0.08]">
                    {SITE.initials}
                  </span>
                </div>
                <img
                  src="/assets/Daksh.jpg"
                  alt={`${SITE.name} — Frontend Developer`}
                  className="relative z-10 h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 border-t border-line bg-surface/88 p-4 backdrop-blur-md">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                    {SITE.name}
                  </p>
                  <p className="mt-1 text-[0.82rem] font-medium text-ink">
                    Frontend Developer · React.js &amp; Next.js
                  </p>
                </div>
              </motion.div>

              <div className="mt-6 flex flex-col gap-2">
                <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                  <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                  {SITE.location}
                </p>
                <p className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted">
                  <Sparkles className="h-3 w-3 text-accent" aria-hidden="true" />
                  {SITE.availabilityNote}
                </p>
              </div>
            </div>

            <div>
              <SectionHeading index="/about" eyebrow="About" title="Frontend developer, product-minded." />

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-8 space-y-5 text-[0.98rem] leading-relaxed text-muted sm:text-[1.05rem]"
              >
                <p>
                  I&apos;m <span className="font-medium text-ink">{SITE.name}</span>, a Frontend
                  Developer based in {SITE.location}. For the past 3.5+ years I&apos;ve been
                  building and maintaining web applications that are used in production — not
                  prototypes.
                </p>
                <p>
                  Most of my work sits where interfaces meet live data: crypto trading platforms,
                  algorithmic trading systems, admin dashboards and commerce storefronts. That means
                  a lot of React, a lot of API and WebSocket integration, and a lot of time spent
                  making sure complex information stays readable.
                </p>
                <p>
                  I care about the whole path — from understanding the requirement, to structuring
                  components, to shipping and maintaining what was shipped. I also use AI-assisted
                  development deliberately, as a way to move faster without giving up control of the
                  architecture.
                </p>
              </motion.div>

              <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
                {STATS.map((stat, index) => (
                  <AnimatedStat key={stat.label} stat={stat} index={index} />
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <Button onClick={downloadResume}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </Button>
                <Button to="/projects" variant="secondary" withArrow>
                  See the Work
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- background + expertise ---------- */}
      <section className="py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <div>
              <SectionHeading index="01" eyebrow="Background" title="Professional background." />
              <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-muted">
                <p>
                  I started with a Bachelor of Computer Applications, then moved straight into
                  product work. First at EzQuant, building an algorithmic trading platform for two
                  years; now at Kretoss Technology, building web applications and client products.
                </p>
                <p>
                  Across both roles the pattern is the same: a real product, real users, and a
                  requirement that the interface stays dependable while the data behind it changes.
                </p>
              </div>

              <div className="mt-10 border border-line bg-surface p-6">
                <p className="flex items-center gap-2.5 label-mono">
                  <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                  Education
                </p>
                <h3 className="mt-4 font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                  {education[0].degree}
                </h3>
                <p className="mt-1.5 text-[0.88rem] text-muted">{education[0].institute}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Tag tone="accent">{education[0].cgpa}</Tag>
                  <Tag>Graduated {education[0].graduation}</Tag>
                </div>
              </div>
            </div>

            <div>
              <SectionHeading index="02" eyebrow="Expertise" title="Technical expertise." />
              <div className="mt-8 space-y-px">
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: index * 0.05 }}
                    className="border-t border-line py-5"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                        {category.title}
                      </h3>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                        {String(category.skills.length).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.85rem] leading-relaxed text-muted">
                      {category.summary}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <Tag key={skill}>{skill}</Tag>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- experience ---------- */}
      <section className="border-t border-line py-12 sm:py-14 lg:py-16">
        <Container>
          <SectionHeading
            index="03"
            eyebrow="Experience"
            title="Where I've worked."
            description="Roles, responsibilities and what I actually shipped."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {experience.map((job, index) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="flex h-full flex-col border border-line bg-surface p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-accent">
                    {job.period}
                  </span>
                  {job.isCurrent && (
                    <span className="rounded-[3px] border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-accent">
                      Current
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-[1.25rem] font-semibold tracking-tight text-ink">
                  {job.role}
                </h3>
                <p className="mt-1 text-[0.9rem] font-medium text-muted">
                  {job.company} · {job.location}
                </p>
                <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">{job.summary}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-line pt-5">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-2 flex-none bg-accent/70" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- philosophy ---------- */}
      <section className="border-t border-line bg-bg-alt/40 py-12 sm:py-14 lg:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
            <SectionHeading
              index="04"
              eyebrow="Philosophy"
              title="How I think about the work."
              description="Four principles that decide most of my technical and design calls."
            />
            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {philosophy.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="bg-surface p-6"
                >
                  <span className="font-mono text-[0.62rem] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-[1.1rem] font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.88rem] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ---------- process ---------- */}
      <Process />

      {/* ---------- resume CTA ---------- */}
      <section className="py-10 sm:py-14">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-start justify-between gap-6 border border-line bg-surface p-7 sm:flex-row sm:items-center sm:p-9"
          >
            <div>
              <p className="label-mono">Resume</p>
              <h3 className="mt-3 font-display text-[1.35rem] font-semibold tracking-tight text-ink sm:text-[1.6rem]">
                Want the one-page version?
              </h3>
              <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-muted">
                Download my formatted PDF résumé covering work experience, selected projects, and
                technical stack.
              </p>
            </div>
            <Button onClick={downloadResume} withArrow>
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </Button>
          </motion.div>
        </Container>
      </section>

      <ContactCTA />

      <div className="pb-10">
        <Container>
          <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            Portfolio built with React, Vite, Tailwind, GSAP and Three.js
          </p>
        </Container>
      </div>
    </PageTransition>
  );
}
