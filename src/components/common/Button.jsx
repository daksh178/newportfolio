import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "../../utils/cn.js";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-[4px] font-medium tracking-tight transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-ink text-bg hover:bg-accent hover:text-white px-6 py-3.5 text-[0.9rem] sm:text-[0.95rem]",
  accent:
    "bg-accent text-white hover:bg-ink hover:text-bg px-6 py-3.5 text-[0.9rem] sm:text-[0.95rem]",
  inverse:
    "border border-white/25 bg-transparent text-[#F1ECE2] hover:border-accent hover:text-accent px-6 py-3.5 text-[0.9rem] sm:text-[0.95rem]",
  secondary:
    "border border-line bg-transparent text-ink hover:border-accent hover:text-accent px-6 py-3.5 text-[0.9rem] sm:text-[0.95rem]",
  subtle:
    "bg-bg-alt text-ink hover:bg-accent hover:text-white px-5 py-3 text-[0.875rem]",
  ghost:
    "text-ink hover:text-accent px-3 py-2 text-[0.9rem]",
  link: "text-accent hover:text-ink px-0 py-0 text-[0.9rem] font-medium underline decoration-accent/40 underline-offset-4 hover:decoration-accent",
};

const sizes = {
  sm: "text-[0.8rem] px-4 py-2.5",
  md: "",
  lg: "text-[1rem] px-7 py-4",
};

const Button = forwardRef(function Button(
  {
    as,
    to,
    href,
    children,
    variant = "primary",
    size = "md",
    className,
    withArrow = false,
    external = false,
    ...props
  },
  ref
) {
  const classes = cn(base, variants[variant], variants[variant] && sizes[size], className);

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {withArrow && (
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { type: "spring", stiffness: 400, damping: 26 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <Link ref={ref} to={to} className={classes} {...props}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-flex">
        <a
          ref={ref}
          href={href}
          className={classes}
          {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
          {...props}
        >
          {content}
        </a>
      </motion.div>
    );
  }

  const Component = as === "a" ? "a" : motion.button;
  return (
    <Component ref={ref} className={classes} {...motionProps} {...props}>
      {content}
    </Component>
  );
});

export default Button;
