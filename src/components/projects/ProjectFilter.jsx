import { motion } from "framer-motion";
import { cn } from "../../utils/cn.js";

export default function ProjectFilter({ categories, active, onChange, counts }) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-2"
    >
      {categories.map((category) => {
        const isActive = category === active;
        const count = counts?.[category];
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className={cn(
              "group relative overflow-hidden rounded-[4px] border px-4 py-2.5 text-[0.82rem] font-medium tracking-tight transition-colors duration-300",
              isActive
                ? "border-ink bg-ink text-bg"
                : "border-line bg-transparent text-muted hover:border-accent/60 hover:text-ink"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="filter-active"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                className="absolute inset-0 rounded-[4px] bg-ink"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              {category}
              {typeof count === "number" && (
                <span
                  className={cn(
                    "font-mono text-[0.6rem]",
                    isActive ? "text-bg/70" : "text-muted/70"
                  )}
                >
                  {String(count).padStart(2, "0")}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
