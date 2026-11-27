import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "../components/common/PageTransition.jsx";
import Container from "../components/common/Container.jsx";
import { navigation } from "../data/navigation.js";
import { useSeo } from "../hooks/useSeo.js";

export default function NotFound() {
  useSeo({
    title: "Page not found",
    description: "This page could not be found.",
  });

  return (
    <PageTransition>
      <section className="relative flex min-h-[calc(100vh-68px)] items-center overflow-hidden py-20">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_50%_0%,var(--dn-accent-soft),transparent_70%)]"
          aria-hidden="true"
        />
        <Container>
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-line bg-surface text-accent">
                <Compass className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="label-mono">Error 404</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-8 font-display text-[clamp(2.6rem,8vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-ink"
            >
              This route doesn&apos;t exist.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="mt-6 max-w-lg text-[0.98rem] leading-relaxed text-muted"
            >
              The page you were looking for has moved, or the link was mistyped. Everything worth
              seeing is one click away.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <Link
                to="/"
                className="group inline-flex items-center gap-2 rounded-[4px] bg-ink px-6 py-3.5 text-[0.9rem] font-medium text-bg transition-colors hover:bg-accent hover:text-white"
              >
                <ArrowLeft
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                Back home
              </Link>
              {navigation
                .filter((item) => item.path !== "/")
                .map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="inline-flex items-center gap-2 rounded-[4px] border border-line px-5 py-3.5 text-[0.9rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {item.label}
                  </Link>
                ))}
            </motion.div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
