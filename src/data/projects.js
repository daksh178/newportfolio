/**
 * Centralised project data.
 *
 * NOTE ON IMAGES: no verified screenshots of these products can be redistributed
 * here, so every `visual` entry describes an *abstract* UI composition that is
 * rendered by <ProjectVisual />. They are clearly captioned as concept visuals —
 * never presented as real product screenshots. Swap in real image paths
 * (`image: "/images/projects/palzea-01.png"`) when assets are available.
 */

const projectVisualNote =
  "Abstract interface study — not an actual product screenshot.";

export const projects = [
  {
    id: 1,
    slug: "palzea",
    title: "Palzea",
    subtitle: "Crypto Trading & P2P Transfer Platform",
    category: "Crypto & Blockchain",
    year: "2024",
    client: "Palzea",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "A responsive cryptocurrency platform focused on trading interfaces and peer-to-peer crypto transfers.",
    overview: [
      "Palzea is a cryptocurrency product built around two experiences: a trading interface that needs to stay legible while markets move, and a peer-to-peer transfer flow where clarity and trust matter more than density.",
      "My work covered the React interface layer — responsive layouts, API-driven views and live market data rendered without jank.",
    ],
    problem:
      "Crypto interfaces fail in two directions. Either they strip so much information away that traders cannot act, or they pack so much into a single view that the interface collapses on a laptop screen and becomes unreadable on mobile.",
    solution:
      "The interface was built as a set of composable React views: a live market area driven by WebSocket streams, structured trade panels that degrade gracefully on smaller screens, and a step-by-step P2P transfer flow that keeps state visible at every stage.",
    responsibilities: [
      "Built responsive user interfaces for trading and account views.",
      "Integrated backend REST APIs for market data, balances and transfers.",
      "Integrated WebSocket streams for live market prices.",
      "Worked on crypto transfer-related interfaces and their states.",
    ],
    features: [
      {
        title: "Live market interface",
        description:
          "Price and market views driven by WebSocket streams with efficient re-rendering so live data stays smooth.",
      },
      {
        title: "P2P transfer flow",
        description:
          "A structured transfer experience with clear confirmations, statuses and error states.",
      },
      {
        title: "Responsive trading views",
        description:
          "Layouts designed to stay usable from widescreen monitors down to small mobile screens.",
      },
    ],
    technologies: [
      "React",
      "Vite",
      "GraphQL",
      "REST APIs",
      "WebSocket",
      "Wallet Integration",
    ],
    challenges: [
      {
        title: "Rendering high-frequency price updates",
        description:
          "Streams arriving at a high rate caused unnecessary React re-renders across the trading view. The solution was to isolate live values into small, focused components so updates stayed contained and the surrounding UI remained stable.",
      },
      {
        title: "Keeping transfer state trustworthy",
        description:
          "A transfer has many states — pending, confirmed, failed, retried. Designing each state explicitly, instead of deriving them on the fly, kept the interface predictable during edge cases.",
      },
    ],
    outcomes: [],
    links: [
      { label: "palzea.com", url: "https://palzea.com" },
      { label: "p2p.palzea.com/en", url: "https://p2p.palzea.com/en" },
    ],
    liveUrl: "https://palzea.com",
    githubUrl: null,
    visual: {
      layout: "market",
      accent: "terracotta",
      image: "/assets/Projects/Palzeaweb.png",
    },
    screenshots: [
      {
        caption: "Palzea web platform — landing & crypto overview",
        layout: "market",
        image: "/assets/Projects/Palzeaweb.png",
        url: "https://palzea.com",
        linkLabel: "palzea.com",
      },
      {
        caption: "Live markets board — Spot, Margin, Futures & Options pairs",
        layout: "list",
        image: "/assets/Projects/Palzeaweb_2.png",
        url: "https://palzea.com",
        linkLabel: "palzea.com",
      },
      {
        caption: "Express P2P Crypto Exchange — instant fiat-to-crypto escrow",
        layout: "steps",
        image: "/assets/Projects/Palzeaweb_p2p.png",
        url: "https://p2p.palzea.com/en",
        linkLabel: "p2p.palzea.com/en",
      },
    ],
  },
  {
    id: 2,
    slug: "iic-metaverse",
    title: "IIC Metaverse",
    subtitle: "Crypto Website and Admin Panel",
    category: "Crypto & Blockchain",
    year: "2024",
    client: "IIC",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "A cryptocurrency website paired with a custom administration panel for managing site content.",
    overview: [
      "IIC Metaverse is a two-sided build: a public-facing crypto website, and an internal admin panel that lets the team keep that website current without depending on a developer for every content change.",
      "The public side was delivered through a customised Webflow template; the admin panel was built from scratch with React, Vite and a Node.js backend.",
    ],
    problem:
      "The marketing site needed to ship fast, but every content update — prices, listings, announcements — was bottlenecked behind a developer. The site could not stay accurate without an editing layer.",
    solution:
      "A React + Vite admin panel connected to a Node.js backend gave the team a structured way to manage content, while Binance public APIs kept live price data flowing to the public site without manual updates.",
    responsibilities: [
      "Customised a Webflow template for the public website.",
      "Built a React + Vite administration panel.",
      "Integrated the panel with a Node.js backend.",
      "Integrated Binance public APIs for live price streams.",
    ],
    features: [
      {
        title: "Content administration",
        description:
          "A structured admin panel for managing the content shown on the public site.",
      },
      {
        title: "Live price stream",
        description:
          "Binance public API integration surfacing live prices on the website.",
      },
      {
        title: "Template-based public site",
        description:
          "A customised Webflow template, extended and wired to the backend where needed.",
      },
    ],
    technologies: ["React", "Vite", "Node.js", "Binance API", "Webflow"],
    challenges: [
      {
        title: "Bridging a template with a custom panel",
        description:
          "The public site was template-based while the panel was fully custom. Keeping a single source of truth for content meant defining clear data contracts between the Node.js backend and both consumers.",
      },
      {
        title: "Live data without lock-in",
        description:
          "Public API rate limits and occasional failures had to be handled gracefully so the site degraded to cached values rather than empty sections.",
      },
    ],
    outcomes: [],
    links: [{ label: "iiccrypto.com", url: "https://iiccrypto.com" }],
    liveUrl: "https://iiccrypto.com",
    githubUrl: null,
    visual: {
      layout: "split",
      accent: "sand",
      image: "/assets/Projects/iicmetaverse.png",
    },
    screenshots: [
      {
        caption: "IIC Metaverse — Hero & Digital Economy landing experience",
        layout: "hero",
        image: "/assets/Projects/iicmetaverse.png",
        url: "https://iiccrypto.com",
        linkLabel: "iiccrypto.com",
      },
      {
        caption: "Who We Are — Ecosystem overview & financial leadership",
        layout: "split",
        image: "/assets/Projects/iicmetaverse_1.png",
      },
      {
        caption: "Token Economy — Live Dinaar Coin & Saya Coin price cards",
        layout: "list",
        image: "/assets/Projects/iicmetaverse_3.png",
      },
      {
        caption: "Technology — Proof-of-Authority (PoA) consensus architecture",
        layout: "admin",
        image: "/assets/Projects/iicmetaverse_4.png",
      },
    ],
  },
  {
    id: 3,
    slug: "boma",
    title: "BOMA",
    subtitle: "Neighbour-First Living Platform",
    category: "Web Applications",
    year: "2024",
    client: "BOMA",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "A community-oriented living platform designed to help users discover and manage housing communities and matching experiences.",
    overview: [
      "BOMA approaches housing from a community angle: instead of listing properties in isolation, it frames living around the neighbourhood and the people in it.",
      "I built the responsive React + Vite interface, the admin dashboard for managing users, and the Supabase backend that ties the two together.",
    ],
    problem:
      "Finding a place to live is usually presented as a property search. The community — who you will actually live alongside — is invisible in most products, and there was no simple way to manage that relationship over time.",
    solution:
      "A product built around communities rather than listings: discovery interfaces for users, an admin dashboard for moderation and management, and an authenticated backend connecting both sides.",
    responsibilities: [
      "Developed responsive React + Vite interfaces.",
      "Built an admin dashboard for managing users.",
      "Implemented the backend using Supabase.",
      "Worked on database, authentication and APIs.",
    ],
    features: [
      {
        title: "Community discovery",
        description:
          "Responsive interfaces for browsing and exploring housing communities.",
      },
      {
        title: "Admin dashboard",
        description:
          "A management surface for users and platform data.",
      },
      {
        title: "Authentication and data layer",
        description:
          "Supabase-backed authentication, database design and API access.",
      },
    ],
    technologies: ["React", "Vite", "Supabase"],
    challenges: [
      {
        title: "Designing for two very different users",
        description:
          "Members browse and interact; administrators moderate and manage. Sharing one component library across both required strict separation between layout primitives and role-specific behaviour.",
      },
      {
        title: "Auth-aware UI state",
        description:
          "Views had to respond to signed-in, signed-out and permission-based states without leaking protected data into the client before it was authorised.",
      },
    ],
    outcomes: [],
    links: [{ label: "boma-living.com", url: "https://boma-living.com" }],
    liveUrl: "https://boma-living.com",
    githubUrl: null,
    visual: {
      layout: "community",
      accent: "olive",
      image: "/assets/Projects/boma_1.png",
    },
    screenshots: [
      {
        caption: "BOMA Living — Pod compatibility & shared-ownership landing page",
        layout: "cards",
        image: "/assets/Projects/boma_1.png",
        url: "https://boma-living.com",
        linkLabel: "boma-living.com",
      },
      {
        caption: "Community onboarding — Pod member login & stability metrics",
        layout: "split",
        image: "/assets/Projects/boma_2.png",
      },
      {
        caption: "Member dashboard — Readiness score, matching pool & profile",
        layout: "admin",
        image: "/assets/Projects/boma_3.png",
        imageSurface: "light",
      },
      {
        caption: "Founder vision & mobile Pod discovery preview",
        layout: "hero",
        image: "/assets/Projects/boma_4.png",
      },
    ],
  },
  {
    id: 5,
    slug: "kretoss-technology",
    title: "Kretoss Technology",
    subtitle: "Company Website and Client Web Development",
    category: "E-commerce",
    year: "2025 — Present",
    client: "Kretoss Technology",
    role: "Frontend Developer (React.js)",
    shortDescription:
      "Professional website development and client project delivery across company and commerce projects.",
    overview: [
      "At Kretoss Technology I work across the company website and a stream of client projects — a mix of React frontends, Shopify and BigCommerce builds and Laravel-adjacent work.",
      "It is agency-style delivery: varied requirements, real deadlines, and components that have to be reusable because the next project will need them.",
    ],
    problem:
      "Client work arrives with different brands, different platforms and different constraints. Building each project from scratch is not sustainable when several are in flight at once.",
    solution:
      "A component-first approach: reusable React components and responsive layouts that adapt to each brand, plus platform-specific customisation where Shopify or BigCommerce is the right foundation.",
    responsibilities: [
      "React and Vite frontend development.",
      "Shopify and BigCommerce customizations.",
      "Responsive UI implementation.",
      "Reusable component development.",
      "AI-assisted development.",
    ],
    features: [
      {
        title: "Reusable component library",
        description:
          "Shared components and patterns reused across client projects to move faster without visual repetition.",
      },
      {
        title: "Commerce customisation",
        description:
          "Shopify and BigCommerce theme and storefront customisations.",
      },
      {
        title: "AI-assisted workflow",
        description:
          "Using AI tooling to speed up implementation and review while keeping architecture decisions deliberate.",
      },
    ],
    technologies: [
      "React",
      "Vite",
      "Shopify",
      "BigCommerce",
      "Laravel",
      "Supabase",
      "AI-assisted development",
    ],
    challenges: [
      {
        title: "Consistency across many clients",
        description:
          "Different brands, one codebase of patterns. Enforcing shared structure while allowing per-project theming kept delivery speed high without every project looking identical.",
      },
    ],
    outcomes: [],
    links: [],
    liveUrl: null,
    githubUrl: null,
    visual: {
      layout: "agency",
      accent: "sand",
      image: "/assets/Projects/kretoss_1.png",
    },
    screenshots: [
      {
        caption: "Kretoss Technology — Custom software, ERP & AI automation hero",
        layout: "hero",
        image: "/assets/Projects/kretoss_1.png",
      },
      {
        caption: "AI-Powered Vibe Coding workflow — interactive assistant showcase",
        layout: "split",
        image: "/assets/Projects/kretoss_2.png",
        imageSurface: "light",
      },
      {
        caption: "Portfolio showcase — Design & development client builds",
        layout: "cards",
        image: "/assets/Projects/kretoss_3.png",
      },
      {
        caption: "ERP & Automation — workflow orchestration & service architecture",
        layout: "admin",
        image: "/assets/Projects/kretoss_4.png",
        imageSurface: "light",
      },
    ],
  },
  {
    id: 6,
    slug: "routek9",
    title: "RouteK9",
    subtitle: "Logistics and Route Planning Platform",
    category: "SaaS & Platforms",
    year: null,
    client: null,
    role: "Frontend Developer",
    shortDescription:
      "A logistics-focused platform for route planning and transportation workflows.",
    overview: [
      "RouteK9 is a logistics platform centred on route planning and the operational workflows that surround transportation.",
      "Detailed case-study material for this project is not published yet — this entry is a summary placeholder kept in the central data file so it can be expanded as details are confirmed.",
    ],
    problem: null,
    solution: null,
    responsibilities: [
      "Frontend development for route planning and logistics workflows.",
    ],
    features: [
      {
        title: "Route planning views",
        description:
          "Interfaces for planning and reviewing transportation routes.",
      },
      {
        title: "Operational workflows",
        description: "Workflow-driven screens supporting logistics operations.",
      },
    ],
    technologies: ["React", "Vite"],
    challenges: [],
    outcomes: [],
    links: [],
    liveUrl: null,
    githubUrl: null,
    visual: {
      layout: "route",
      accent: "olive",
      image: "/assets/Projects/routek9_1.png",
      imageSurface: "light",
    },
    screenshots: [
      {
        caption: "RouteK9 — Nationwide delivery route marketplace & revenue view",
        layout: "hero",
        image: "/assets/Projects/routek9_1.png",
        imageSurface: "light",
      },
      {
        caption: "Route Planner — Interactive multi-stop map & stop optimization",
        layout: "route",
        image: "/assets/Projects/routek9_2.png",
        imageSurface: "light",
      },
      {
        caption: "Training Library — Self-paced courier business courses",
        layout: "cards",
        image: "/assets/Projects/routek9_3.png",
        imageSurface: "light",
      },
      {
        caption: "Gov Contracts — Verified federal courier contracts directory",
        layout: "list",
        image: "/assets/Projects/routek9_4.png",
        imageSurface: "light",
      },
    ],
  },
];

export const projectCategories = [
  "All",
  "Web Applications",
  "Crypto & Blockchain",
  "SaaS & Platforms",
  "E-commerce",
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);

export const getNextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
};

export const featuredProjects = projects.slice(0, 3);
export const additionalProjects = projects.slice(3);

export const VISUAL_NOTE = projectVisualNote;
