import { cn } from "../../utils/cn.js";

export default function Tag({ children, className, tone = "default" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border px-2.5 py-1 font-mono text-[0.68rem] tracking-[0.04em] uppercase transition-colors",
        tone === "accent"
          ? "border-accent/40 text-accent bg-accent-soft"
          : "border-line text-muted bg-transparent",
        className
      )}
    >
      {children}
    </span>
  );
}
