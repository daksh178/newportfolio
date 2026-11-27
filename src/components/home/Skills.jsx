import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Layers3 } from "lucide-react";
import { FaCss3Alt } from "react-icons/fa6";
import { RiSparkling2Line } from "react-icons/ri";
import {
  SiAxios,
  SiBigcommerce,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMongodb,
  SiMui,
  SiNextdotjs,
  SiNetlify,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiShopify,
  SiSocketdotio,
  SiSupabase,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { TbApi, TbCode, TbHierarchy2, TbPlugConnected, TbWorldDownload } from "react-icons/tb";
import Container from "../common/Container.jsx";
import SectionHeading from "../common/SectionHeading.jsx";
import { skillCategories } from "../../data/skills.js";
import { useTilt } from "../../hooks/useTilt.js";
import { cn } from "../../utils/cn.js";

const SKILL_ICONS = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: FaCss3Alt,
  "Tailwind CSS": SiTailwindcss,
  "Material UI": SiMui,
  Bootstrap: SiBootstrap,
  Redux: SiRedux,
  "Context API": TbHierarchy2,
  "Node.js": SiNodedotjs,
  MongoDB: SiMongodb,
  Supabase: SiSupabase,
  Laravel: SiLaravel,
  "REST API": TbApi,
  Axios: SiAxios,
  Fetch: TbWorldDownload,
  WebSocket: TbPlugConnected,
  "Socket.io": SiSocketdotio,
  Shopify: SiShopify,
  BigCommerce: SiBigcommerce,
  Git: SiGit,
  GitHub: SiGithub,
  Vite: SiVite,
  Netlify: SiNetlify,
  Vercel: SiVercel,
  "AI-assisted development": RiSparkling2Line,
};

function SkillIcon({ name }) {
  const Icon = SKILL_ICONS[name] || TbCode;
  return (
    <span
      className="flex h-7 w-7 flex-none items-center justify-center rounded-[4px] border border-line/70 bg-bg-alt/60 text-muted transition-colors duration-300 group-hover:border-accent/40 group-hover:text-accent"
      aria-hidden="true"
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}

function SkillTile({ name, index }) {
  const { ref, onPointerMove, onPointerLeave, isActive } = useTilt({ max: 10 });
  return (
    <motion.li
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.035, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={isActive ? { transition: "transform 350ms cubic-bezier(0.22,1,0.36,1)" } : undefined}
        className="group flex h-full items-center justify-between gap-3 border border-line bg-surface px-4 py-3.5 transition-colors duration-300 hover:border-accent/60"
      >
        <span className="flex min-w-0 items-center gap-3">
          <span
            className="h-1.5 w-1.5 flex-none rounded-full bg-accent opacity-70 transition-opacity group-hover:opacity-100"
            aria-hidden="true"
          />
          <span className="text-[0.875rem] font-medium tracking-tight text-ink">{name}</span>
        </span>
        <SkillIcon name={name} />
      </div>
    </motion.li>
  );
}

function CategoryPanel({ category }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[1.35rem] font-semibold tracking-tight text-ink">
          {category.title}
        </h3>
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
          {category.skills.length} tools
        </span>
      </div>
      <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-muted">
        {category.summary}
      </p>
      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {category.skills.map((skill, index) => (
          <SkillTile key={skill} name={skill} index={index} />
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((category) => category.id === activeId);

  return (
    <section id="skills" className="border-t border-line bg-bg-alt/40 py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          index="03"
          eyebrow="Capabilities"
          title="Tools I Work With."
          description="Organised by layer. I pick what the product needs — not what is fashionable this month."
        />

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-[0.32fr_0.68fr] lg:gap-12">
          {/* category rail */}
          <div role="tablist" aria-label="Skill categories" className="flex flex-col gap-1">
            {skillCategories.map((category) => {
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  id={`tab-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  className={cn(
                    "group relative flex items-center justify-between gap-3 border-l-2 px-4 py-3.5 text-left transition-colors duration-300",
                    isActive
                      ? "border-accent bg-surface text-ink"
                      : "border-transparent text-muted hover:border-line hover:bg-surface/60 hover:text-ink"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Layers3
                      className={cn(
                        "h-3.5 w-3.5 transition-colors",
                        isActive ? "text-accent" : "text-muted"
                      )}
                      aria-hidden="true"
                    />
                    <span className="text-[0.9rem] font-medium tracking-tight">
                      {category.title}
                    </span>
                  </span>
                  <span className="font-mono text-[0.6rem] text-muted">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className="border border-line bg-surface p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <CategoryPanel category={active} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* mobile accordion */}
        <div className="mt-8 lg:hidden">
          {skillCategories.map((category) => (
            <details
              key={category.id}
              className="border-b border-line"
              open={category.id === activeId}
            >
              <summary className="flex cursor-pointer items-center justify-between py-4 text-[0.95rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-3">
                  <ChevronDown className="h-4 w-4 text-accent" aria-hidden="true" />
                  {category.title}
                </span>
                <span className="font-mono text-[0.6rem] text-muted">
                  {category.skills.length}
                </span>
              </summary>
              <ul className="grid gap-2 pb-4">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="group flex items-center justify-between gap-3 border border-line bg-surface px-3.5 py-3"
                  >
                    <span className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent/70" aria-hidden="true" />
                      <span className="text-[0.85rem] font-medium text-ink">{skill}</span>
                    </span>
                    <SkillIcon name={skill} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
