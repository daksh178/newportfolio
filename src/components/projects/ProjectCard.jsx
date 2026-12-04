import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "../common/ProjectVisual.jsx";
import Tag from "../common/Tag.jsx";
import { useTilt } from "../../hooks/useTilt.js";
import { cn } from "../../utils/cn.js";

export default function ProjectCard({ project, index = 0, featured = false }) {
  const { ref, onPointerMove, onPointerLeave, isActive } = useTilt({ max: featured ? 4 : 5 });
  const hasImage = Boolean(project.visual?.image);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group relative", featured && "lg:col-span-2")}
    >
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={isActive ? { transition: "transform 400ms cubic-bezier(0.22,1,0.36,1)" } : undefined}
        className="flex h-full flex-col border border-line bg-surface transition-[border-color,box-shadow] duration-500 group-hover:border-accent/60 group-hover:shadow-[0_28px_60px_-40px_rgba(36,37,33,0.6)]"
      >
        <Link
          to={`/projects/${project.slug}`}
          className="flex flex-1 flex-col focus:outline-none"
          aria-label={`${project.title} — view case study`}
        >
          {/* Visual */}
          <div className="relative overflow-hidden border-b border-line">
            <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
              <ProjectVisual
                layout={project.visual?.layout}
                accent={project.visual?.accent}
                image={project.visual?.image}
                imageSurface={project.visual?.imageSurface}
                ratio={
                  featured
                    ? hasImage
                      ? "aspect-[21/10]"
                      : "aspect-[16/9]"
                    : hasImage
                      ? "aspect-[19/10]"
                      : "aspect-[16/10]"
                }
                label={
                  hasImage
                    ? `${project.title} — product screenshot`
                    : `${project.title} — abstract interface study`
                }
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-black/55 to-transparent px-4 pb-3 pt-10">
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/85">
                {hasImage ? "Live platform screenshot" : "Concept visual — not a product screenshot"}
              </span>
              {project.year && (
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/70">
                  {project.year}
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col p-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                {project.category}
              </span>
              {project.role && (
                <span className="hidden font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted sm:block">
                  {project.role}
                </span>
              )}
            </div>

            <h3
              className={cn(
                "mt-3 font-display font-semibold tracking-tight text-ink",
                featured ? "text-[1.5rem] sm:text-[1.85rem]" : "text-[1.25rem] sm:text-[1.35rem]"
              )}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-[0.85rem] font-medium text-muted">{project.subtitle}</p>

            <p className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-muted">
              {project.shortDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, featured ? 6 : 4).map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
              {project.technologies.length > (featured ? 6 : 4) && (
                <Tag tone="accent">+{project.technologies.length - (featured ? 6 : 4)}</Tag>
              )}
            </div>
          </div>
        </Link>

        <div className="mx-5 mb-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 sm:mx-6 sm:mb-6">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2.5 text-[0.85rem] font-medium text-ink transition-colors hover:text-accent"
          >
            <span>View Project</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line text-muted transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>

          {project.links?.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-line px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
