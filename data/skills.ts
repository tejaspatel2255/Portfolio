export interface SkillLayer {
  id: string;
  layer: string;
  plainEnglish: string;
  items: string[];
}

export const skillLayers: SkillLayer[] = [
  {
    id: "languages",
    layer: "Languages",
    plainEnglish: "Programming languages used across web, mobile, backend, and databases.",
    items: ["Python", "TypeScript", "JavaScript", "SQL", "Dart"],
  },
  {
    id: "frontend",
    layer: "Frontend & 3D",
    plainEnglish: "What users see, scroll, and interact with on web and mobile.",
    items: [
      "React",
      "Next.js",
      "Flutter",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Recharts",
      "Leaflet.js",
    ],
  },
  {
    id: "backend",
    layer: "Backend & Auth",
    plainEnglish: "APIs, authentication, and role-based permission rules.",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "JWT login",
      "Role-based access control",
    ],
  },
  {
    id: "databases",
    layer: "Databases",
    plainEnglish: "Where user records, schemas, and security policies live safely.",
    items: ["PostgreSQL", "Supabase (Row-Level Security)", "SQL"],
  },
  {
    id: "ai-ml",
    layer: "AI / ML",
    plainEnglish: "LLM APIs, multi-agent systems, vision models, and prediction.",
    items: [
      "LLM APIs (Groq/Llama 3, Gemini)",
      "Multi-agent apps",
      "Vision models",
      "Random Forest",
    ],
  },
  {
    id: "tools",
    layer: "Tools",
    plainEnglish: "Version control, hosting, end-to-end testing, and core foundations.",
    items: ["Git", "GitHub", "Vercel", "Playwright", "Data Structures and Algorithms"],
  },
];

// Four solid product layers matching the 3D architecture model
export interface ArchitectureLayer {
  id: "interface" | "api" | "ai" | "database";
  name: string;
  summary: string;
  skills: string[];
}

export const architectureLayers: ArchitectureLayer[] = [
  {
    id: "interface",
    name: "Interface",
    summary: "Fast, accessible web and mobile surfaces built for real workflows.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Flutter",
      "Dart",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Recharts",
      "Leaflet.js",
    ],
  },
  {
    id: "api",
    name: "API",
    summary: "Typed endpoints, authentication, and role-based permissions.",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "JWT login",
      "Role-based access",
    ],
  },
  {
    id: "ai",
    name: "AI",
    summary: "LLM APIs, vision supervision, prediction models, and multi-agent apps.",
    skills: [
      "Python",
      "LLM APIs (Groq/Llama 3, Gemini)",
      "Multi-agent apps",
      "Vision models",
      "Random Forest",
      "Playwright",
    ],
  },
  {
    id: "database",
    name: "Database",
    summary: "Relational schemas, row-level security, deployment, and CS fundamentals.",
    skills: [
      "PostgreSQL",
      "Supabase (Row-Level Security)",
      "SQL",
      "Git & GitHub",
      "Vercel",
      "Data Structures & Algorithms",
    ],
  },
];
