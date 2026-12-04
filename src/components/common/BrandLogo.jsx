import { SITE } from "../../utils/constants.js";
import { cn } from "../../utils/cn.js";

/** Theme-aware DN monogram logo switching cleanly between light and dark assets. */
export default function BrandLogo({ className }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center", className)}>
      <img
        src="/assets/dn_logo_light.png"
        alt={`${SITE.initials} logo`}
        className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] dark:hidden sm:h-9"
      />
      <img
        src="/assets/dn_logo_dark.png"
        alt={`${SITE.initials} logo`}
        className="hidden h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] dark:block sm:h-9"
      />
    </span>
  );
}
