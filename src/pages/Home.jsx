import PageTransition from "../components/common/PageTransition.jsx";
import Hero from "../components/home/Hero.jsx";
import AboutPreview from "../components/home/AboutPreview.jsx";
import FeaturedProjects from "../components/home/FeaturedProjects.jsx";
import Skills from "../components/home/Skills.jsx";
import Experience from "../components/home/Experience.jsx";
import Process from "../components/home/Process.jsx";
import ContactCTA from "../components/home/ContactCTA.jsx";
import { useSeo } from "../hooks/useSeo.js";
import { SITE } from "../utils/constants.js";

export default function Home() {
  useSeo({
    title: "Frontend Developer | React.js & Full-Stack Developer",
    description: SITE.description,
  });

  return (
    <PageTransition>
      <Hero />
      <AboutPreview />
      <FeaturedProjects />
      <Skills />
      <Experience />
      <Process />
      <ContactCTA />
    </PageTransition>
  );
}
