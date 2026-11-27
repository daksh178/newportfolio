export const skillCategories = [
  {
    id: "frontend",
    title: "Frontend",
    summary: "The layer I know best — component architecture, styling and rendering performance.",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    id: "state",
    title: "State Management",
    summary: "Predictable application state as interfaces grow in complexity.",
    skills: ["Redux", "Context API"],
  },
  {
    id: "backend",
    title: "Backend",
    summary: "Server-side and data work needed to ship complete products.",
    skills: ["Node.js", "MongoDB", "Supabase", "Laravel"],
  },
  {
    id: "api",
    title: "API & Real-Time",
    summary: "Integrating services and streaming live data into the UI.",
    skills: ["REST API", "Axios", "Fetch", "WebSocket", "Socket.io"],
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    summary: "Commerce platforms, storefront customisation and client delivery.",
    skills: ["Shopify", "BigCommerce"],
  },
  {
    id: "tools",
    title: "Tools",
    summary: "Build tooling, deployment and AI-assisted development.",
    skills: [
      "Git",
      "GitHub",
      "Vite",
      "Netlify",
      "Vercel",
      "AI-assisted development",
    ],
  },
];

/** Flat list used for the marquee / hero tag cloud. */
export const allSkills = skillCategories.flatMap((category) => category.skills);
