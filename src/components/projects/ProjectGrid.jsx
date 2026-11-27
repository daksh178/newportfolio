import { AnimatePresence, motion } from "framer-motion";
import { FolderSearch } from "lucide-react";
import ProjectCard from "./ProjectCard.jsx";
import { cn } from "../../utils/cn.js";

function EmptyState({ category, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.4 }}
      className="col-span-full flex flex-col items-center justify-center border border-dashed border-line bg-bg-alt/40 px-6 py-20 text-center"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-surface text-accent">
        <FolderSearch className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-6 font-display text-[1.25rem] font-semibold text-ink">
        Nothing in {category} yet
      </h3>
      <p className="mt-2 max-w-sm text-[0.9rem] leading-relaxed text-muted">
        This category is currently empty. Projects are added here as soon as the work can be shared
        publicly.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-[4px] border border-line px-5 py-2.5 text-[0.85rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
      >
        Show all projects
      </button>
    </motion.div>
  );
}

export default function ProjectGrid({ projects, category, onReset, className }) {
  return (
    <motion.div layout className={cn("grid gap-6 sm:grid-cols-2 lg:gap-8", className)}>
      <AnimatePresence mode="popLayout">
        {projects.length === 0 ? (
          <EmptyState key="empty" category={category} onReset={onReset} />
        ) : (
          projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))
        )}
      </AnimatePresence>
    </motion.div>
  );
}
