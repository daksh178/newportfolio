import { Link } from "react-router-dom";
import { ArrowUp, Linkedin, Mail, MapPin } from "lucide-react";
import { footerNavigation } from "../../data/navigation.js";
import { SITE, SOCIALS } from "../../utils/constants.js";
import { scrollToTop } from "../../hooks/useLenis.js";
import BrandLogo from "./BrandLogo.jsx";

const socialLinks = [
  { label: "LinkedIn", href: SOCIALS.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-alt/60">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8 lg:py-16">
        <div>
          <Link to="/" className="group inline-flex items-center gap-3">
            <BrandLogo />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                {SITE.name}
              </span>
              <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                Frontend Developer
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-[0.9rem] leading-relaxed text-muted">
            {SITE.role}
          </p>
          <p className="mt-3 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {SITE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <p className="label-mono">Navigate</p>
          <ul className="mt-4 space-y-2.5">
            {footerNavigation.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="text-[0.9rem] text-muted transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label-mono">Elsewhere</p>
          <ul className="mt-4 space-y-2.5">
            {socialLinks.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2.5 text-[0.9rem] text-muted transition-colors hover:text-accent"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
            © {year} {SITE.name} — All rights reserved
          </p>
          <button
            type="button"
            onClick={() => scrollToTop(false)}
            className="group inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
