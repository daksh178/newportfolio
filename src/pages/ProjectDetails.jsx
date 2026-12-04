import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  User,
} from "lucide-react";
import PageTransition from "../components/common/PageTransition.jsx";
import Container from "../components/common/Container.jsx";
import Tag from "../components/common/Tag.jsx";
import ProjectVisual from "../components/common/ProjectVisual.jsx";
import ProjectOverview from "../components/projects/ProjectOverview.jsx";
import ProjectGallery from "../components/projects/ProjectGallery.jsx";
import ProjectNavigation from "../components/projects/ProjectNavigation.jsx";
import { getNextProject, getProjectBySlug } from "../data/projects.js";
import { useSeo } from "../hooks/useSeo.js";
import { VISUAL_NOTE } from "../data/projects.js";

function MetaItem({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col gap-1.5 border-t border-line pt-4">
      <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
        <Icon className="h-3 w-3 text-accent" aria-hidden="true" />
        {label}
      </span>
      <span className="text-[0.9rem] font-medium text-ink">{value}</span>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4">
      <span className="label-mono">{children}</span>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </div>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const next = getNextProject(slug);

  useSeo({
    title: project ? `${project.title} — ${project.subtitle}` : "Project not found",
    description: project ? project.shortDescription : undefined,
  });

  if (!project) {
    return (
      <PageTransition>
        <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-accent">
            404
          </span>
          <h1 className="mt-4 font-display text-[2rem] font-bold text-ink">
            Project not found
          </h1>
          <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
            The case study you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/projects"
            className="mt-8 inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 text-[0.875rem] font-medium text-bg transition-colors hover:bg-accent hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Browse all projects
          </Link>
        </Container>
      </PageTransition>
    );
  }

  const hasLinks = Boolean(project.liveUrl || project.githubUrl || project.links?.length);

  return (
    <PageTransition>
      {/* ---------- hero ---------- */}
      <section className="relative border-b border-line pb-10 pt-10 sm:pt-12 lg:pb-12 lg:pt-14">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_25%_0%,var(--dn-accent-soft),transparent_70%)]"
          aria-hidden="true"
        />
        <Container>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            All Projects
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-wrap items-center gap-3"
              >
                <Tag tone="accent">{project.category}</Tag>
                {project.year && (
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                    {project.year}
                  </span>
                )}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.06 }}
                className="mt-5 font-display text-[clamp(2.3rem,6vw,4.2rem)] font-bold leading-[0.98] tracking-[-0.03em] text-ink"
              >
                {project.title}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="mt-4 max-w-xl text-[1rem] font-medium leading-relaxed text-muted sm:text-[1.15rem]"
              >
                {project.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18 }}
                className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted sm:text-[1rem]"
              >
                {project.shortDescription}
              </motion.p>

              {hasLinks && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24 }}
                  className="mt-8 flex flex-wrap gap-3"
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 rounded-[4px] bg-ink px-5 py-3 text-[0.875rem] font-medium text-bg transition-colors hover:bg-accent hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      Live Website
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-2 rounded-[4px] border border-line px-5 py-3 text-[0.875rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      GitHub Repository
                    </a>
                  )}
                  {project.links
                    ?.filter((link) => link.url !== project.liveUrl)
                    .map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group inline-flex items-center gap-2 rounded-[4px] border border-line px-5 py-3 text-[0.875rem] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        {link.label}
                      </a>
                    ))}
                </motion.div>
              )}
            </div>

            {/* metadata rail */}
            <motion.aside
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="h-fit border border-line bg-bg-alt/40 p-6"
            >
              <p className="label-mono">Project Details</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {project.client && <MetaItem icon={User} label="Client" value={project.client} />}
                {project.role && <MetaItem icon={Layers} label="Role" value={project.role} />}
                {project.year && (
                  <MetaItem icon={Calendar} label="Timeline" value={project.year} />
                )}
                <MetaItem
                  icon={Sparkles}
                  label="Stack"
                  value={`${project.technologies.length} technologies`}
                />
              </div>
            </motion.aside>
          </div>
        </Container>
      </section>

      {/* ---------- preview ---------- */}
      <section className="py-8 sm:py-10 lg:py-12">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectVisual
              layout={project.visual?.layout}
              accent={project.visual?.accent}
              image={project.visual?.image}
              imageSurface={project.visual?.imageSurface}
              ratio={project.visual?.image ? "aspect-[21/10]" : "aspect-[16/9] lg:aspect-[21/9]"}
              label={
                project.visual?.image
                  ? `${project.title} — live platform screenshot`
                  : `${project.title} — abstract interface study`
              }
            />
          </motion.div>
          <p className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
            {project.visual?.image
              ? `Live platform screenshot · ${project.title}`
              : VISUAL_NOTE}
          </p>
        </Container>
      </section>

      {/* ---------- body ---------- */}
      <section className="pb-12 sm:pb-14 lg:pb-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.68fr_0.32fr] lg:gap-16">
            {/* main column */}
            <div className="space-y-14">
              <ProjectOverview project={project} />

              {project.features?.length > 0 && (
                <div>
                  <SectionLabel>Key Features</SectionLabel>
                  <div className="mt-6 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
                    {project.features.map((feature, index) => (
                      <motion.div
                        key={feature.title}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.55, delay: index * 0.05 }}
                        className="bg-surface p-5 sm:p-6"
                      >
                        <span className="font-mono text-[0.62rem] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h4 className="mt-2 font-display text-[1.05rem] font-semibold tracking-tight text-ink">
                          {feature.title}
                        </h4>
                        <p className="mt-2 text-[0.88rem] leading-relaxed text-muted">
                          {feature.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {project.challenges?.length > 0 && (
                <div>
                  <SectionLabel>Challenges &amp; Development</SectionLabel>
                  <div className="mt-6 space-y-8">
                    {project.challenges.map((challenge, index) => (
                      <motion.div
                        key={challenge.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.6, delay: index * 0.05 }}
                        className="border-l-2 border-accent/40 pl-5"
                      >
                        <h4 className="font-display text-[1.1rem] font-semibold tracking-tight text-ink">
                          {challenge.title}
                        </h4>
                        <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
                          {challenge.description}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {project.screenshots?.length > 0 && (
                <div>
                  <SectionLabel>Gallery</SectionLabel>
                  <div className="mt-6">
                    <ProjectGallery project={project} />
                  </div>
                </div>
              )}
            </div>

            {/* sticky sidebar */}
            <aside className="h-fit space-y-8 lg:sticky lg:top-[100px]">
              <div className="border border-line bg-surface p-6">
                <p className="label-mono">Technology Stack</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>
              </div>

              {hasLinks && (
                <div className="border border-line bg-surface p-6">
                  <p className="label-mono">Links</p>
                  <ul className="mt-4 space-y-2.5">
                    {project.liveUrl && (
                      <li>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center justify-between gap-3 text-[0.88rem] text-ink transition-colors hover:text-accent"
                        >
                          Live Website
                          <ExternalLink className="h-4 w-4 text-muted" aria-hidden="true" />
                        </a>
                      </li>
                    )}
                    {project.githubUrl && (
                      <li>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center justify-between gap-3 text-[0.88rem] text-ink transition-colors hover:text-accent"
                        >
                          GitHub Repository
                          <Github className="h-4 w-4 text-muted" aria-hidden="true" />
                        </a>
                      </li>
                    )}
                    {project.links?.map((link) => (
                      <li key={link.url}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex items-center justify-between gap-3 text-[0.88rem] text-ink transition-colors hover:text-accent"
                        >
                          {link.label}
                          <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!project.liveUrl && !project.githubUrl && (
                <div className="border border-dashed border-line bg-bg-alt/40 p-6">
                  <p className="label-mono">Links</p>
                  <p className="mt-3 text-[0.85rem] leading-relaxed text-muted">
                    No public link is available for this project. Details can be shared directly —
                    just ask.
                  </p>
                </div>
              )}

              <div className="border border-line bg-bg-alt/40 p-6">
                <p className="label-mono">Interested in similar work?</p>
                <Link
                  to="/contact"
                  className="mt-3 inline-flex items-center gap-2 text-[0.88rem] font-medium text-ink transition-colors hover:text-accent"
                >
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ---------- next project ---------- */}
      <section className="border-t border-line py-10 sm:py-12">
        <Container>
          <ProjectNavigation project={next} />
        </Container>
      </section>
    </PageTransition>
  );
}
