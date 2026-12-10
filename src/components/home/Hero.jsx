import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Linkedin, Mail, MapPin } from "lucide-react";
import Button from "../common/Button.jsx";
import SceneLoader from "../../three/SceneLoader.jsx";
import { SITE, SOCIALS, STATS } from "../../utils/constants.js";
import { allSkills } from "../../data/skills.js";
import { downloadResume } from "../../utils/resume.js";
import { usePrefersReducedMotion } from "../../hooks/useEnvironment.js";

const socials = [
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
];

const HERO_HEADLINES = [
  {
    words: ["Interfaces", "Built", "to", "Perform."],
    accents: ["Perform."],
  },
  {
    words: ["Fast,", "Scalable", "React", "Products."],
    accents: ["React", "Products."],
  },
  {
    words: ["Clean", "Code.", "Real", "Impact."],
    accents: ["Real", "Impact."],
  },
  {
    words: ["Design", "That", "Works", "Everywhere."],
    accents: ["Works", "Everywhere."],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    if (reduced) return undefined;
    const id = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HERO_HEADLINES.length);
    }, 3200);
    return () => clearInterval(id);
  }, [reduced]);

  const activeHeadline = HERO_HEADLINES[headlineIndex];

  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      {/* warm backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(75%_55%_at_75%_10%,var(--dn-accent-soft),transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-line" />
      </div>

      <div className="shell grid items-center gap-6 pb-8 pt-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-10 lg:pt-8">
        {/* ---------- copy ---------- */}
        <div className="relative z-10 max-w-xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.05 }}
            className="flex items-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span className="label-mono">Hello, I&apos;m Daksh.</span>
          </motion.div>

          {/* Rotating hero headline kept compact so the hero fits within a single screen */}
          <div className="mt-3.5 min-h-[78px] sm:min-h-[108px] lg:min-h-[124px]">
            <h1 id="hero-heading" className="font-display text-hero font-bold text-ink">
              <AnimatePresence mode="wait">
                <motion.span
                  key={headlineIndex}
                  initial={reduced ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -14 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
                >
                  {activeHeadline.words.map((word, idx) => {
                    const isAccent = activeHeadline.accents.includes(word);
                    return (
                      <span
                        key={`${word}-${idx}`}
                        className={isAccent ? "text-accent" : undefined}
                      >
                        {word}
                        {idx < activeHeadline.words.length - 1 ? " " : ""}
                      </span>
                    );
                  })}
                </motion.span>
              </AnimatePresence>
            </h1>
          </div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-3.5 max-w-[35rem] text-[0.94rem] leading-relaxed text-muted sm:text-[1rem]"
          >
            {SITE.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5"
          >
            <span className="flex items-center gap-2.5">
              <span className="dn-pulse-ring relative flex h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-[0.85rem] font-medium text-ink">{SITE.availability}</span>
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden="true" />
            <span className="flex items-center gap-2 text-[0.85rem] text-muted">
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              {SITE.location}
            </span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Button to="/projects" withArrow>
              Explore My Work
            </Button>
            <Button to="/contact" variant="secondary">
              Let&apos;s Talk
            </Button>
          </motion.div>
        </div>

        {/* ---------- 3D scene ---------- */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="dn-canvas-wrap relative h-[320px] w-full sm:h-[380px] lg:h-[440px] xl:h-[470px]"
          >
            <SceneLoader />
          </motion.div>

          {/* modern vertical icon dock for LinkedIn, Email & Resume */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
            aria-label="Quick links"
            className="absolute right-1 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-1.5 rounded-full border border-line bg-surface/85 p-1.5 shadow-[0_14px_34px_-18px_rgba(36,37,33,0.35)] backdrop-blur-md sm:right-2"
          >
            {socials.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer noopener"
                  aria-label={item.label}
                  className="group relative flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-accent hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span className="pointer-events-none absolute right-full mr-2.5 translate-x-1 whitespace-nowrap rounded-full border border-line bg-ink px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bg opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                    {item.label}
                  </span>
                </a>
              );
            })}
            <span className="mx-1.5 h-px bg-line" aria-hidden="true" />
            <button
              type="button"
              onClick={downloadResume}
              aria-label="Download Resume"
              className="group relative flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-accent hover:text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span className="pointer-events-none absolute right-full mr-2.5 translate-x-1 whitespace-nowrap rounded-full border border-line bg-ink px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-bg opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                Resume
              </span>
            </button>
          </motion.div>

          {/* floating meta chips (CSS only, no perf cost) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="pointer-events-none absolute bottom-2 right-0 hidden max-w-[190px] border border-line bg-surface/90 p-3 backdrop-blur-sm xl:block"
          >
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">Focus</p>
            <p className="mt-1.5 text-[0.8rem] leading-snug text-ink">
              Trading interfaces, dashboards & product UIs
            </p>
          </motion.div>
        </div>
      </div>

      {/* ---------- stat band ---------- */}
      <div className="border-y border-line bg-bg-alt/50">
        <div className="shell grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="px-2 py-5 sm:px-6 sm:py-6"
            >
              <p className="font-display text-[1.5rem] font-bold leading-none text-ink sm:text-[1.85rem]">
                {stat.value}
              </p>
              <p className="mt-1.5 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---------- technology marquee ---------- */}
      <div
        className="relative overflow-hidden border-b border-line py-3.5"
        aria-hidden="true"
      >
        <div className="dn-marquee-track flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
          {[...allSkills, ...allSkills].map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="flex items-center gap-10 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted"
            >
              {skill}
              <span className="h-1 w-1 rounded-full bg-accent/60" />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-bg to-transparent" />
      </div>
    </section>
  );
}
