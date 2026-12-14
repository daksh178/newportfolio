import { SITE } from "../../utils/constants.js";

/** Fixed top single-line banner: sticky left label + right-to-left scrolling disclaimer. */
export default function PortfolioNoticeMarquee() {
  if (!SITE.portfolioNotice) return null;

  return (
    <div
      role="region"
      aria-label="Portfolio disclaimer"
      className="fixed inset-x-0 top-0 z-[55] flex h-7 items-center overflow-hidden border-b border-line bg-bg-alt/95 backdrop-blur-md"
    >
      {/* Sticky left label */}
      <div className="relative z-20 flex h-full shrink-0 items-center gap-1.5 border-r border-line bg-bg-alt px-2.5 sm:gap-2 sm:px-3.5">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
        <span className="whitespace-nowrap font-mono text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-ink sm:text-[0.62rem] sm:tracking-[0.16em]">
          {SITE.portfolioNoticeLabel || "Portfolio Disclaimer:"}
        </span>
      </div>

      {/* Continuous right-to-left single-line marquee */}
      <div className="relative flex h-full min-w-0 flex-1 items-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-5 bg-gradient-to-r from-bg-alt to-transparent"
          aria-hidden="true"
        />
        <div className="dn-marquee-notice flex w-max items-center whitespace-nowrap will-change-transform">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
              className="inline-flex items-center whitespace-nowrap pr-12 font-mono text-[0.6rem] tracking-[0.04em] text-muted sm:text-[0.64rem]"
            >
              {SITE.portfolioNotice}
            </span>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 bg-gradient-to-l from-bg-alt to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
