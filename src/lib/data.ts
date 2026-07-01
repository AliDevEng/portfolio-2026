import type {
  PersonalInfo,
  HeroData,
  CodeSnippetData,
  AboutData,
  ExperienceEntry,
  SkillCategory,
  Project,
  ContactData,
  NavLink,
} from "./types";

/* ─── Navigation ─── */
export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

/* ─── Personal ─── */
export const personal: PersonalInfo = {
  name: "Ali Rezai",
  location: "Malmö, Sweden",
  title: "Full Stack Developer | Software Engineer",
  email: "ali.rezai.developer@gmail.com",
  linkedin: "https://www.linkedin.com/in/ali-rezai-314172168",
  github: "https://github.com/AliDevEng",
  resumePdf: "/Ali-Rezai-CV.pdf",
};

/* ─── Hero ─── */
export const heroData: HeroData = {
  heading: "Full Stack Developer building scalable web applications",
  subtext:
    "Software Engineer Intern with a structured engineering mindset, building modern web applications with Node.js, TypeScript, React, and SQL — with growing cloud focus (Azure).",
  keywordLine:
    "Full Stack • Backend • REST APIs • SQL • CI/CD • Docker • Azure • Agile",
  ctaPrimary: { label: "Let's Connect", href: "#contact" },
  ctaSecondary: { label: "Download Resume", href: "/Ali-Rezai-CV.pdf" },
};

/* ─── Decorative code snippet ─── */
export const codeSnippetData: CodeSnippetData = {
  title: "Portfolio.ts",
  lines: [
    `const developer = {`,
    `  name: "Ali Rezai",`,
    `  role: "Full Stack Developer",`,
    `  location: "Malmö, Sweden",`,
    `  stack: ["Node.js", "TypeScript", "React", "Java", "C#",`,
    `          ".NET", "SQL", "Docker", "CI/CD"],`,
    `  focus: ["Backend APIs", "Frontend"]`,
    `}`,
    ``,
    `export default developer;`,
  ],
};

/* ─── About ─── */
export const aboutData: AboutData = {
  heading: "About",
  subheading: "Me",
  paragraph:
    "I am currently a Software Engineer Intern at Peak Energy. I moved into software from a civil and structural engineering background, which shaped how I work: structured, detail-oriented, and focused on quality. I enjoy building maintainable solutions across backend and frontend, and I am continuously developing my skills in cloud and modern engineering practices.",
  stats: [
    {
      label: "Current Role",
      value: "Software Engineer Intern at Peak Energy",
    },
    { label: "Core Stack", value: "Node.js • TypeScript • React • SQL" },
  ],
  image: "/projects/developer.png",
};

/* ─── Experience ─── */
export const experienceEntries: ExperienceEntry[] = [
  {
    company: "Peak Energy",
    role: "Software Engineer Intern",
    dates: "2025 – Present",
    location: "Malmö",
    bullets: [
      "Built and improved backend and frontend features using Node.js, TypeScript, and React.",
      "Developed and maintained REST APIs and SQL-backed data flows.",
      "Worked with Docker and CI/CD (CircleCI) to support reliable releases.",
      "Collaborated in Agile workflows, focusing on quality, scalability, and maintainability.",
    ],
  },
  {
    company: "OGR Handel & Service",
    role: "Project Manager / Operations Manager",
    dates: "2021 – 2024",
    location: "Malmö",
    bullets: [
      "Planned operations, coordinated stakeholders, and improved processes with clear documentation.",
      "Managed priorities, delivery, and follow-ups with responsibility and structure.",
      "Strengthened communication and collaboration across teams/partners.",
    ],
  },
  {
    company: "WSP & COWI",
    role: "Bridge / Structural Designer",
    dates: "2019 – 2021",
    location: "Malmö",
    bullets: [
      "Produced technical design documentation, calculations, and quality assurance.",
      "Worked in multidisciplinary teams and followed structured engineering standards.",
      "Strong attention to detail, compliance, and professional documentation.",
    ],
  },
];

/* ─── Skills ─── */
export const skillCategories: SkillCategory[] = [
  { name: "Languages", items: ["C#", "TypeScript", "JavaScript", "Java"] },
  { name: "Frontend", items: ["React", "Next.js", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", ".NET Core", "Spring", "REST APIs"] },
  { name: "Data", items: ["SQL", "MySQL", "SQLite"] },
  {
    name: "Cloud / DevOps",
    items: ["Microsoft Azure", "Docker", "CI/CD"],
  },
  {
    name: "Tools",
    items: [
      "Git",
      "Jira",
      "Trello",
      "Bitbucket",
      "Confluence",
      "Figma",
      "Photoshop",
    ],
  },
  {
    name: "Methods",
    items: ["Agile", "Documentation", "Testing mindset", "Quality assurance"],
  },
];

/* ─── Projects ─── */
export const projects: Project[] = [
  {
    title: "TradeSignal AI – AI Trading Signal Platform",
    category: "Full-Stack · AI",
    description:
      "Full-stack platform that analyses FX and precious-metals markets to generate structured trading signals — entry, stop-loss, and three take-profit targets — from AI-driven, multi-timeframe technical analysis. A provider pattern lets the AI engine switch between Groq and Anthropic Claude, while an async FastAPI backend ingests and schedules market data on a PostgreSQL store.",
    tech: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Zustand",
      "React Query",
      "FastAPI",
      "Python",
      "SQLAlchemy 2.0",
      "PostgreSQL 16",
      "Anthropic Claude",
    ],
    highlights: [
      "AI-driven, multi-timeframe analysis producing entry, stop-loss and TP1–TP3 targets per asset",
      "Provider pattern for a switchable AI backend (Groq in dev, Anthropic Claude in production)",
      "Async FastAPI + PostgreSQL with scheduled market-data ingestion via APScheduler and Twelve Data",
    ],
    source: "https://github.com/AliDevEng/TradeSignalApp",
    featured: true,
  },
  {
    title: "FareTracker – Flight Price Tracking App",
    category: "Full-Stack",
    description:
      "End-to-end flight-price tracker that removes the tedium of watching airline fares: set a target price for a route, walk away, and get notified when fares drop below it. Users manage multiple watches across currencies through a polished React interface backed by a cleanly layered FastAPI service.",
    tech: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "shadcn/ui",
      "TanStack Query",
      "Zod",
      "FastAPI",
      "Python 3.11",
      "Pydantic v2",
      "PostgreSQL",
    ],
    highlights: [
      "Full CRUD flight watches with target-price comparison and multi-currency support (SEK/EUR/GBP/USD)",
      "Layered FastAPI backend (routes → services → database) with Pydantic v2 validation and dependency injection",
      "Type-safe end to end, covered by a pytest service-layer test suite",
    ],
    source: "https://github.com/AliDevEng/FareTracker-FullStack",
    featured: true,
  },
  {
    title: "Car Rental Management System – Backend API (.NET)",
    category: "Backend API",
    description:
      "Scalable RESTful backend API built with .NET 10 and Clean Architecture principles, designed for managing car inventory, bookings, and administrative operations. Features a layered architecture with Entity Framework Core, code-first migrations, and a foundation for JWT-based authentication.",
    tech: [
      ".NET 10",
      "C#",
      "ASP.NET Core",
      "Entity Framework Core",
      "MySQL",
      "REST API",
      "Clean Architecture",
    ],
    source: "https://github.com/AliDevEng/car-rental-api-net10",
  },
  {
    title: "Fullstack Car Rental System (Java)",
    category: "Full-Stack",
    description:
      "End-to-end car rental platform with booking workflows, admin dashboards, and customer-facing views. Built with a structured domain model, RESTful API layer using Spring Boot, and SQL persistence via MySQL. Includes role-based access and data validation across the full stack.",
    tech: ["Java", "Spring Boot", "MySQL", "JavaScript", "REST API"],
    source:
      "https://github.com/AliDevEng/Fullstack-car-rental-and-admin-management-system",
  },
  {
    title: "Energy-Tech Internship – Production Contributions",
    category: "Professional",
    description:
      "Delivered production-grade backend and frontend improvements during internship at an energy-tech company. Focused on building reliable REST APIs, React-based UI features, and SQL-backed data flows within Agile workflows, Docker containers, and CI/CD pipelines.",
    tech: ["Node.js", "TypeScript", "React", "SQL", "Docker", "CI/CD"],
    source: "#",
    confidential: true,
  },
];

/* ─── Contact ─── */
export const contactData: ContactData = {
  heading: "Get in Touch",
  subtext: "Want to talk about a junior role or collaboration? Email me directly.",
};
