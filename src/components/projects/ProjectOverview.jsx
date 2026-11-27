import { motion } from "framer-motion";
import { Lightbulb, Target, Wrench } from "lucide-react";

function Block({ icon: Icon, label, children, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-line pt-8"
    >
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-line bg-surface text-accent">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
        <h3 className="font-display text-[1.15rem] font-semibold tracking-tight text-ink">
          {label}
        </h3>
      </div>
      <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-muted">{children}</div>
    </motion.div>
  );
}

/** Overview / problem / solution / responsibilities blocks. */
export default function ProjectOverview({ project }) {
  const { overview, problem, solution, responsibilities } = project;

  return (
    <div className="space-y-12">
      {overview?.length > 0 && (
        <div>
          <p className="label-mono">Overview</p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="mt-5 space-y-4 text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]"
          >
            {overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </motion.div>
        </div>
      )}

      {problem && (
        <Block icon={Target} label="The Problem" index={0}>
          <p>{problem}</p>
        </Block>
      )}

      {solution && (
        <Block icon={Lightbulb} label="The Solution" index={1}>
          <p>{solution}</p>
        </Block>
      )}

      {responsibilities?.length > 0 && (
        <Block icon={Wrench} label="My Role" index={2}>
          <ul className="space-y-3">
            {responsibilities.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1 w-3 flex-none bg-accent" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Block>
      )}
    </div>
  );
}
