import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import Container from "../common/Container.jsx";
import Button from "../common/Button.jsx";
import { SITE } from "../../utils/constants.js";

export default function ContactCTA() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
      <div className="relative overflow-hidden rounded-[8px] bg-[#242521]">
        {/* animated rings */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
            className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/10"
          >
            <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-accent" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -left-24 h-[380px] w-[380px] rounded-full border border-white/[0.08]"
          >
            <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-white/40" />
          </motion.div>
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_80%_20%,rgba(196,119,82,0.22),transparent_70%)]" />
        </div>

        <Container className="relative z-10 grid gap-10 px-6 py-14 sm:px-10 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-14 lg:py-20">
          <div>
            <p className="flex items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Contact
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl font-display text-[clamp(1.9rem,4.4vw,3.3rem)] font-bold leading-[1.05] text-[#F1ECE2]"
            >
              Have an Idea? Let&apos;s Build Something Great.
            </motion.h2>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-white/65 sm:text-[1.02rem]">
              I&apos;m always interested in working on meaningful digital products, modern web
              applications and challenging development projects.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/contact" variant="accent" withArrow>
                Start a Conversation
              </Button>
              <Button href={`mailto:${SITE.email}`} external variant="inverse">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Me
              </Button>
            </div>
          </div>

          {/* contact card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="self-center border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-white/45">
                  Direct
                </p>
                <p className="mt-1 text-[0.9rem] font-medium text-[#F1ECE2]">{SITE.email}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
              <p className="text-[0.85rem] leading-relaxed text-white/60">
                Typical reply within a day. Share a rough brief, a Figma link or a single paragraph —
                whatever you have.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="group inline-flex items-center gap-2 text-[0.85rem] font-medium text-accent"
              >
                Write an email
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
