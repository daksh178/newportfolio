import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "../../data/navigation.js";
import { SITE } from "../../utils/constants.js";
import { cn } from "../../utils/cn.js";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock scroll (and Lenis) while the mobile menu is open.
  useEffect(() => {
    const lenis = window.__lenis;
    document.body.style.overflow = open ? "hidden" : "";
    if (lenis) {
      if (open) lenis.stop();
      else lenis.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled
          ? "border-b border-line bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        className="shell flex h-[68px] items-center justify-between gap-4"
        aria-label="Primary navigation"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3"
          aria-label={`${SITE.name} — home`}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-[4px] bg-ink text-bg transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
            <span className="font-display text-[0.8rem] font-bold tracking-tight">
              {SITE.initials}
            </span>
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-[0.95rem] font-semibold tracking-tight text-ink">
              {SITE.name}
            </span>
            <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
              Frontend Developer
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} end={item.path === "/"} className="relative block">
                {({ isActive }) => (
                  <span
                    className={cn(
                      "relative flex items-center px-4 py-2 text-[0.9rem] transition-colors duration-300",
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-[4px] bg-bg-alt"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-dot"
                        className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            to="/contact"
            className="group hidden items-center gap-2 rounded-[4px] bg-ink px-5 py-2.5 text-[0.875rem] font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-white sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-line text-ink transition-colors hover:border-accent hover:text-accent lg:hidden"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={open ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -40 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 40 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {open ? (
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                ) : (
                  <Menu className="h-4.5 w-4.5" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {/* Mobile / tablet overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-[68px] z-40 bg-bg lg:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.045, staggerDirection: -1 } },
                visible: { transition: { staggerChildren: 0.055 } },
              }}
              className="shell flex flex-col py-6"
            >
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = item.path === "/" ? pathname === "/" : pathname.startsWith(item.path);
                return (
                  <motion.li
                    key={item.path}
                    variants={{
                      hidden: { opacity: 0, y: 18 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="border-b border-line"
                  >
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className="flex items-center justify-between py-5 text-left"
                    >
                      <span className="flex items-center gap-4">
                        <Icon
                          className={cn("h-4 w-4", active ? "text-accent" : "text-muted")}
                          aria-hidden="true"
                        />
                        <span
                          className={cn(
                            "font-display text-[1.5rem] font-semibold tracking-tight",
                            active ? "text-ink" : "text-muted"
                          )}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-muted" aria-hidden="true" />
                    </NavLink>
                  </motion.li>
                );
              })}
              <motion.li
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }}
                className="pt-8"
              >
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center justify-between rounded-[4px] bg-ink px-5 py-4 text-bg"
                >
                  <span className="text-[0.95rem] font-medium">Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
                  {SITE.location}
                </p>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
