import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Button from "../common/Button.jsx";

const highlights = [
  "3.5+ Years Experience",
  "10+ Projects Delivered",
  "React.js & Next.js",
  "Full-Stack Development",
];

export default function AboutPreview() {
  return (
    <section id="about-preview" className="py-12 sm:py-14 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Introduction"
          title="A Little About Me"
        />

        <div className="mt-8 grid items-start gap-12 lg:mt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="group relative aspect-[4/4.3] w-full max-w-[420px] overflow-hidden border border-line bg-bg-alt"
          >
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <span className="font-display text-[7rem] font-bold leading-none text-ink/[0.07]">
                DN
              </span>
            </div>
            <img
              src="/assets/Daksh.jpg"
              alt="Daksh Nandwana — Frontend Developer"
              loading="lazy"
              className="relative z-10 h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 border-t border-line bg-surface/95 p-4 backdrop-blur-md sm:p-5">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                Ahmedabad · India
              </p>
              <p className="mt-1 text-[0.9rem] font-medium text-ink">
                Frontend Developer, building products end to end.
              </p>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="space-y-5 text-[0.98rem] leading-relaxed text-muted sm:text-[1.05rem]"
            >
              <p>
                I&apos;m a Frontend Developer with{" "}
                <span className="font-medium text-ink">3.5+ years of experience</span> building and
                maintaining production web applications.
              </p>
              <p>
                My primary expertise is React.js and Next.js, with additional experience in Node.js,
                API integrations, database management, e-commerce platforms and AI-assisted
                development.
              </p>
              <p>
                I&apos;ve worked on crypto platforms, algorithmic trading systems, admin dashboards,
                e-commerce websites and community-based digital products.
              </p>
            </motion.div>

            <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {highlights.map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="flex items-center gap-3 bg-surface px-4 py-4"
                >
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent-soft text-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.9rem] font-medium text-ink">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="pt-2">
              <Button to="/about" variant="secondary" withArrow>
                More About Me
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
