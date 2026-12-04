import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import ProjectVisual from "../common/ProjectVisual.jsx";

/** Next-project card + back link. */
export default function ProjectNavigation({ project }) {
  if (!project) return null;

  const hasImage = Boolean(project.visual?.image);

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 text-[0.85rem] font-medium text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to Projects
        </Link>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
          Next Project
        </span>
      </div>

      <Link
        to={`/projects/${project.slug}`}
        className="group mt-6 block focus:outline-none"
        aria-label={`Next project: ${project.title}`}
      >
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid overflow-hidden border border-line bg-surface transition-colors duration-500 group-hover:border-accent/60 lg:grid-cols-[0.42fr_0.58fr]"
        >
          <div className="relative overflow-hidden border-b border-line lg:border-b-0 lg:border-r">
            <div className="h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
              <ProjectVisual
                layout={project.visual?.layout}
                accent={project.visual?.accent}
                image={project.visual?.image}
                imageSurface={project.visual?.imageSurface}
                className="rounded-none border-0"
                ratio="aspect-[19/10] lg:aspect-auto lg:h-full"
                label={
                  hasImage
                    ? `${project.title} — live platform screenshot`
                    : `${project.title} — abstract interface study`
                }
              />
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
              {project.category}
            </span>
            <h3 className="mt-3 font-display text-[1.5rem] font-semibold tracking-tight text-ink sm:text-[1.85rem]">
              {project.title}
            </h3>
            <p className="mt-1.5 text-[0.9rem] font-medium text-muted">{project.subtitle}</p>
            <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-muted">
              {project.shortDescription}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-[0.85rem] font-medium text-ink transition-colors group-hover:text-accent">
              View Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </motion.article>
      </Link>
    </div>
  );
}
