/**
 * Centralised project summary data.
 * Projects are presented as concise overview cards with live links where public.
 */

const projectVisualNote =
  "Abstract interface study — not an actual product screenshot.";

export const projects = [
  {
    id: 6,
    slug: "routiva",
    title: "Routiva",
    subtitle: "Smart Ride-Sharing Platform",
    category: "Web Applications",
    year: null,
    role: "Frontend Developer",
    shortDescription:
      "A smart ride-sharing platform that connects daily commuters across Ahmedabad and Gandhinagar travelling along similar routes, helping them find ride partners and share travel expenses — cutting costs, traffic congestion, and fuel consumption.",
    technologies: [],
    links: [
      {
        label: "routiva-landingpage.netlify.app",
        url: "https://routiva-landingpage.netlify.app/",
      },
    ],
    liveUrl: "https://routiva-landingpage.netlify.app/",
    visual: {
      layout: "route",
      accent: "terracotta",
      image: "/assets/Projects/routiva.png",
    },
  },
  {
    id: 1,
    slug: "palzea",
    title: "Palzea",
    subtitle: "Crypto Trading & P2P Transfer Platform",
    category: "Crypto & Blockchain",
    year: "2024",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "A responsive cryptocurrency platform focused on live trading interfaces and peer-to-peer crypto transfers.",
    technologies: [
      "React",
      "Vite",
      "GraphQL",
      "REST APIs",
      "WebSocket",
      "Wallet Integration",
    ],
    links: [
      { label: "palzea.com", url: "https://palzea.com" },
      { label: "p2p.palzea.com/en", url: "https://p2p.palzea.com/en" },
    ],
    liveUrl: "https://palzea.com",
    visual: {
      layout: "market",
      accent: "terracotta",
      image: "/assets/Projects/Palzeaweb.png",
    },
  },
  {
    id: 2,
    slug: "iic-metaverse",
    title: "IIC Metaverse",
    subtitle: "Crypto Website and Admin Panel",
    category: "Crypto & Blockchain",
    year: "2024",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "A cryptocurrency website paired with a custom React + Node.js administration panel and live Binance price feeds.",
    technologies: ["React", "Vite", "Node.js", "Binance API", "Webflow"],
    links: [{ label: "iiccrypto.com", url: "https://iiccrypto.com" }],
    liveUrl: "https://iiccrypto.com",
    visual: {
      layout: "split",
      accent: "sand",
      image: "/assets/Projects/iicmetaverse.png",
    },
  },
  {
    id: 3,
    slug: "boma",
    title: "BOMA",
    subtitle: "Neighbour-First Living Platform",
    category: "Web Applications",
    year: "2024",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "A community-oriented living platform designed to help users discover and manage housing communities and matching experiences.",
    technologies: ["React", "Vite", "Supabase"],
    links: [{ label: "boma-living.com", url: "https://boma-living.com" }],
    liveUrl: "https://boma-living.com",
    visual: {
      layout: "community",
      accent: "olive",
      image: "/assets/Projects/boma_1.png",
    },
  },
  {
    id: 4,
    slug: "kretoss-technology",
    title: "Kretoss Technology",
    subtitle: "Company Website and Client Web Development",
    category: "E-commerce",
    year: "2025 — Present",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "Professional website development and client project delivery across company and commerce builds.",
    technologies: [
      "React",
      "Vite",
      "Shopify",
      "BigCommerce",
      "Laravel",
      "Supabase",
      "AI-assisted development",
    ],
    links: [],
    liveUrl: null,
    visual: {
      layout: "agency",
      accent: "sand",
      image: "/assets/Projects/kretoss_1.png",
    },
  },
  {
    id: 5,
    slug: "routek9",
    title: "RouteK9",
    subtitle: "Logistics and Route Planning Platform",
    category: "SaaS & Platforms",
    year: null,
    role: "Frontend Developer",
    shortDescription:
      "A logistics-focused platform for delivery route discovery, multi-stop route planning, and transportation workflows.",
    technologies: ["React", "Vite"],
    links: [],
    liveUrl: null,
    visual: {
      layout: "route",
      accent: "olive",
      image: "/assets/Projects/routek9_1.png",
      imageSurface: "light",
    },
  },
];

export const projectCategories = [
  "All",
  "Web Applications",
  "Crypto & Blockchain",
  "SaaS & Platforms",
  "E-commerce",
];

export const featuredProjects = projects.slice(0, 4);
export const additionalProjects = projects.slice(4);

export const VISUAL_NOTE = projectVisualNote;
