import { motion } from "framer-motion";
import { cn } from "../../utils/cn.js";

/**
 * Editorial section heading: index, eyebrow label, large title, optional lead copy.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {(eyebrow || index) && (
        <div
          className={cn(
            "flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          {index && (
            <span className="font-mono text-[0.7rem] text-accent tabular-nums">
              {index}
            </span>
          )}
          {eyebrow && (
            <span className="label-mono">
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span className="ml-2">{eyebrow}</span>
            </span>
          )}
          <span
            className={cn(
              "hidden h-px flex-1 bg-line sm:block",
              align === "center" && "max-w-[80px]"
            )}
            aria-hidden="true"
          />
        </div>
      )}

      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl text-[clamp(1.85rem,4vw,3.1rem)] font-bold leading-[1.06] text-ink"
        >
          {title}
        </motion.h2>
      )}

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-[0.98rem] leading-relaxed text-muted sm:text-[1.05rem]"
        >
          {description}
        </motion.p>
      )}

      {children}
    </div>
  );
}
