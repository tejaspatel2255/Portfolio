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
    items: ["C", "C++", "Java", "Python", "TypeScript", "JavaScript", "Dart", "SQL"],
  },
  {
    id: "frontend",
    layer: "Frontend & 3D",
    plainEnglish: "What users see, scroll, and interact with on web and mobile.",
    items: [
      "React",
      "Next.js",
      "Flutter",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "Vite",
      "Zustand",
      "TanStack Query",
      "Recharts",
      "Chart.js",
      "Three.js",
      "GSAP",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    layer: "Backend & Auth",
    plainEnglish: "APIs, real-time sockets, logins, and permission rules.",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "Flask-SocketIO",
      "REST APIs",
      "JWT login",
      "Role-based access control",
    ],
  },
  {
    id: "databases",
    layer: "Databases & Offline",
    plainEnglish: "Where user records, files, and offline data live safely.",
    items: [
      "PostgreSQL",
      "Supabase (Row-Level Security)",
      "MySQL",
      "SQLite",
      "IndexedDB",
    ],
  },
  {
    id: "ai-ml",
    layer: "AI / ML",
    plainEnglish: "Machine learning, speech-to-text, and multi-agent LLM systems.",
    items: [
      "Random Forest",
      "Whisper speech-to-text",
      "LLM APIs (Groq/Llama 3, Gemini, OpenRouter)",
      "Multi-agent setups",
    ],
  },
  {
    id: "tools",
    layer: "Tools",
    plainEnglish: "Version control, hosting, maps, testing, and core foundations.",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Playwright",
      "Leaflet.js",
      "Service Workers",
      "Data Structures & Algorithms",
    ],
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
      "Flutter",
      "Tailwind CSS",
      "Three.js",
      "GSAP",
      "Zustand",
      "TanStack Query",
      "Recharts",
      "Leaflet.js",
    ],
  },
  {
    id: "api",
    name: "API",
    summary: "Typed endpoints, real-time sockets, authentication, and role permissions.",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Flask",
      "Flask-SocketIO",
      "REST APIs",
      "JWT login",
      "Role-based access control",
      "Service Workers",
    ],
  },
  {
    id: "ai",
    name: "AI",
    summary: "Practical prediction models, vision supervision, speech-to-text, and agent teams.",
    skills: [
      "Python",
      "Random Forest",
      "Whisper speech-to-text",
      "Groq / Llama 3",
      "Gemini",
      "OpenRouter",
      "Multi-agent setups",
      "Playwright",
    ],
  },
  {
    id: "database",
    name: "Database",
    summary: "Relational schemas, row-level security, sequences, and offline sync.",
    skills: [
      "PostgreSQL",
      "Supabase (Row-Level Security)",
      "SQL",
      "MySQL",
      "SQLite",
      "IndexedDB",
    ],
  },
];
