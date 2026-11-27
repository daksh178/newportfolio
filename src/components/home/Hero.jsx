import { motion } from "framer-motion";
import { Download, Linkedin, Mail, MapPin } from "lucide-react";
import TextReveal from "../animations/TextReveal.jsx";
import Button from "../common/Button.jsx";
import SceneLoader from "../../three/SceneLoader.jsx";
import { SITE, SOCIALS, STATS } from "../../utils/constants.js";
import { allSkills } from "../../data/skills.js";
import { downloadResume } from "../../utils/resume.js";

const socials = [
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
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

      <div className="shell grid items-center gap-8 pb-12 pt-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-6 lg:pb-16 lg:pt-14">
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

          <TextReveal
            as="h1"
            id="hero-heading"
            text="Building Digital Experiences That Work, Feel and Perform."
            accentWords={["Work,", "Feel", "and", "Perform."]}
            delay={0.15}
            stagger={0.055}
            className="mt-5 font-display text-hero font-bold text-ink"
          />

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-6 max-w-[36rem] text-[0.95rem] leading-relaxed text-muted sm:text-[1.05rem]"
          >
            {SITE.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 0.85 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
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
            transition={{ duration: 0.6, delay: 0.95 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button to="/projects" withArrow>
              Explore My Work
            </Button>
            <Button to="/contact" variant="secondary">
              Let&apos;s Talk
            </Button>
            <Button variant="ghost" onClick={downloadResume}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6, delay: 1.05 }}
            className="mt-9 flex items-center gap-4"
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
                  className="group flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-accent"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{item.label}</span>
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* ---------- 3D scene ---------- */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="dn-canvas-wrap relative h-[340px] w-full sm:h-[420px] lg:h-[520px] xl:h-[560px]"
          >
            <SceneLoader />
          </motion.div>

          {/* floating meta chips (CSS only, no perf cost) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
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
              className="px-2 py-6 sm:px-6 sm:py-8"
            >
              <p className="font-display text-[1.6rem] font-bold leading-none text-ink sm:text-[2rem]">
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---------- technology marquee ---------- */}
      <div
        className="relative overflow-hidden border-b border-line py-4"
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
