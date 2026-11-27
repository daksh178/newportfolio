import { motion } from "framer-motion";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import Button from "../common/Button.jsx";
import ProjectCard from "../projects/ProjectCard.jsx";
import { additionalProjects, featuredProjects } from "../../data/projects.js";

export default function FeaturedProjects() {
  return (
    <section id="work" className="border-t border-line py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="02"
            eyebrow="Selected Work"
            title="Selected Work."
            description="A selection of digital products and platforms I've helped design and develop."
            className="max-w-2xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
          >
            <Button to="/projects" variant="secondary" withArrow>
              View All Projects
            </Button>
          </motion.div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>

        <div className="mt-10 lg:mt-14">
          <div className="flex items-center gap-4">
            <span className="label-mono">More Projects</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {additionalProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
