export interface SkillLayer {
  id: string;
  layer: string;
  plainEnglish: string;
  items: string[];
}

export const skillLayers: SkillLayer[] = [
  {
    id: "languages",
    layer: "01 / LANGUAGES",
    plainEnglish: "Programming languages used across web, mobile, backend, and databases.",
    items: [
      "C",
      "C++",
      "Java",
      "Python",
      "TypeScript",
      "JavaScript",
      "Dart",
      "SQL",
    ],
  },
  {
    id: "frontend",
    layer: "02 / FRONTEND & 3D",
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
    layer: "03 / BACKEND & AUTH",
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
    layer: "04 / DATABASES & OFFLINE",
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
    layer: "05 / AI & ML",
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
    layer: "06 / TOOLS & WORKFLOW",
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
