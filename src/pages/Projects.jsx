import { useMemo, useState } from "react";
import PageTransition from "../components/common/PageTransition.jsx";
import Container from "../components/common/Container.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import ScrollReveal from "../components/animations/ScrollReveal.jsx";
import ProjectFilter from "../components/projects/ProjectFilter.jsx";
import ProjectGrid from "../components/projects/ProjectGrid.jsx";
import { VISUAL_NOTE, projectCategories, projects } from "../data/projects.js";
import { useSeo } from "../hooks/useSeo.js";

export default function Projects() {
  const [category, setCategory] = useState("All");

  useSeo({
    title: "Projects",
    description:
      "Selected projects by Daksh Nandwana — crypto platforms, algorithmic trading systems, community products, e-commerce builds and modern web applications.",
  });

  const counts = useMemo(() => {
    const map = { All: projects.length };
    projects.forEach((project) => {
      map[project.category] = (map[project.category] || 0) + 1;
    });
    return map;
  }, []);

  const visible = useMemo(
    () => (category === "All" ? projects : projects.filter((p) => p.category === category)),
    [category]
  );

  return (
    <PageTransition>
      {/* header */}
      <section className="relative border-b border-line py-10 sm:py-12 lg:py-16">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_20%_0%,var(--dn-accent-soft),transparent_70%)]"
          aria-hidden="true"
        />
        <Container>
          <SectionHeading
            index="/projects"
            eyebrow="Portfolio"
            title="Projects."
            description="A collection of platforms and products I have built and maintained — from live trading interfaces to community-driven web applications. Each case study covers the problem, the build and my actual role."
          />
          <div className="mt-8 flex flex-col gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <ProjectFilter
              categories={projectCategories}
              active={category}
              onChange={setCategory}
              counts={counts}
            />
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
              {String(visible.length).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}{" "}
              shown
            </p>
          </div>
        </Container>
      </section>

      {/* grid */}
      <section className="py-10 sm:py-12 lg:py-14">
        <Container>
          <ProjectGrid
            projects={visible}
            category={category}
            onReset={() => setCategory("All")}
          />
        </Container>
      </section>

      {/* image note (shown only when placeholder concept visuals exist) */}
      {projects.some((p) => !p.visual?.image) && (
        <section className="pb-12 sm:pb-14">
          <Container>
            <ScrollReveal y={22} className="mt-0">
              <div
                data-reveal
                className="flex flex-col gap-3 border border-line bg-bg-alt/50 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-6"
              >
                <span className="label-mono">A note on images</span>
                <p className="max-w-3xl text-[0.85rem] leading-relaxed text-muted">{VISUAL_NOTE}</p>
              </div>
            </ScrollReveal>
          </Container>
        </section>
      )}
    </PageTransition>
  );
}
