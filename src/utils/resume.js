import { SITE, SOCIALS } from "./constants.js";
import { experience } from "../data/experience.js";
import { skillCategories } from "../data/skills.js";
import { projects } from "../data/projects.js";

/**
 * Generates a plain-text résumé from the same source of truth as the site and
 * triggers a download. Replace with a real PDF link when one is available.
 */
export function downloadResume() {
  const lines = [];
  const rule = "=".repeat(64);

  lines.push(SITE.name.toUpperCase());
  lines.push(SITE.role);
  lines.push(`${SITE.location} · ${SITE.email}`);
  lines.push(SOCIALS.linkedin);
  lines.push(rule, "");

  lines.push("PROFILE");
  lines.push(SITE.description, "");

  lines.push(rule);
  lines.push("EXPERIENCE");
  lines.push(rule, "");
  experience.forEach((job) => {
    lines.push(`${job.role} — ${job.company}`);
    lines.push(`${job.period} · ${job.location}`);
    job.responsibilities.forEach((item) => lines.push(`  - ${item}`));
    lines.push("");
  });

  lines.push(rule);
  lines.push("SELECTED PROJECTS");
  lines.push(rule, "");
  projects.forEach((project) => {
    lines.push(`${project.title} — ${project.subtitle}`);
    if (project.shortDescription) lines.push(project.shortDescription);
    lines.push(`  Stack: ${project.technologies.join(", ")}`);
    if (project.liveUrl) lines.push(`  Web: ${project.liveUrl}`);
    lines.push("");
  });

  lines.push(rule);
  lines.push("TECHNICAL SKILLS");
  lines.push(rule, "");
  skillCategories.forEach((category) => {
    lines.push(`${category.title}: ${category.skills.join(", ")}`);
  });
  lines.push("");

  lines.push(rule);
  lines.push("EDUCATION");
  lines.push(rule, "");
  lines.push("Bachelor of Computer Applications (BCA)");
  lines.push("Shri Chimanbhai Patel Institute (SVGU) · 7.88 CGPA · 2023");

  const blob = new Blob([lines.join("\n")], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Daksh-Nandwana-Resume.txt";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
