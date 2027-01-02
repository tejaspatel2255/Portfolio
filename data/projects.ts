export type ProjectWorldType =
  | "erp"
  | "screenguard"
  | "trading"
  | "blazze";

export interface FlagshipProject {
  id: string;
  num: string;
  name: string;
  plainEnglish: string;
  whatIBuilt: string;
  techSummary: string;
  highlights: string[];
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  screenshotUrl?: string;
  illustrativeNote?: string;
  clientLabel?: string;
  isClientWork?: boolean;
  worldType: ProjectWorldType;
}

export interface NetworkProject {
  id: string;
  name: string;
  plainEnglish: string;
  techSummary: string;
  tags: string[];
  demoUrl?: string;
  demoLabel?: string;
  secondaryDemoUrl?: string;
  secondaryDemoLabel?: string;
  githubUrl?: string;
  status?: "In Progress";
  category?: "team" | "volunteer" | "client" | "personal";
  collaborator?: string;
  inResume: boolean;
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "erp-nexus",
    num: "01",
    name: "ERP Nexus",
    plainEnglish:
      "A complete business system that connects sales, purchasing, inventory, factory production, quality checks, and HR in one place.",
    whatIBuilt:
      "Built and deployed an ERP system with 13 manufacturing and supply-chain modules, a 59-table PostgreSQL schema with triggers and sequences, parameterized queries, JWT httpOnly refresh login, role-based access for 45 actions, INR dashboards, and printable invoices, POs, quotations, and challans.",
    techSummary:
      "13-module Enterprise Resource Planning system for manufacturing and supply chain on a 59-table PostgreSQL database with triggers, sequences, parameterized queries, JWT httpOnly refresh auth, Helmet headers, login rate limiting, and role-based access for 45 actions.",
    highlights: [
      "13 modules",
      "59 PostgreSQL tables",
      "Role access for 45 actions",
    ],
    tags: ["React 18", "Vite", "Node.js", "Express", "PostgreSQL", "Supabase", "Recharts"],
    demoUrl: "https://erp-system-frontend-black.vercel.app",
    screenshotUrl: "/projects/erp-nexus.webp",
    worldType: "erp",
  },
  {
    id: "screenguard",
    num: "02",
    name: "ScreenGuard",
    plainEnglish:
      "An AI assistant that watches a shared screen and warns the operator before a skipped step or wrong value causes a mistake.",
    whatIBuilt:
      "Built a four-stage supervisor flow (Observe, Verify, Decide, Act) using a vision model, Pydantic output validation, a four-outcome state machine (ADVANCE, WAIT, WARN, STOP), and SHA-256 frame caching for the Meta Global AI Developer Hackathon.",
    techSummary:
      "Real-time AI supervisor built for the Meta Global AI Developer Hackathon (Indie Developer Track). Four-stage flow (Observe, Verify, Decide, Act) using vision checks, Pydantic validation, a 4-outcome state machine (ADVANCE/WAIT/WARN/STOP), and SHA-256 frame caching.",
    highlights: [
      "Up to 80% fewer API calls",
      "Caught all 8 seeded-error sessions out of 16 tested",
    ],
    tags: ["React 19", "Vite", "FastAPI", "Python", "Groq", "Pydantic", "Playwright"],
    demoUrl: "https://screenguard-seven.vercel.app",
    githubUrl: "https://github.com/tejaspatel2255/screenguard-meta",
    screenshotUrl: "/projects/screenguard.webp",
    worldType: "screenguard",
  },
  {
    id: "paper-trading",
    num: "03",
    name: "AI-Powered Paper Trading Platform",
    plainEnglish:
      "Practice buying and selling Indian stocks with INR 10,00,000 of virtual money and an AI model that suggests Buy, Hold, or Sell.",
    whatIBuilt:
      "Built a virtual NSE/BSE trading app with INR 10,00,000 practice capital, live quotes, interactive Recharts charts, a Random Forest Buy/Hold/Sell signal feature, FastAPI backend, and Supabase PostgreSQL Row-Level Security.",
    techSummary:
      "Virtual NSE/BSE trading app with live quotes, interactive Recharts charts, a Random Forest signal model, FastAPI backend, and Supabase PostgreSQL Row-Level Security.",
    highlights: [
      "INR 10,00,000 practice capital",
      "Random Forest Buy/Hold/Sell signals",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Recharts", "FastAPI", "Supabase"],
    demoUrl: "https://ai-powered-paper-trading-web-app.vercel.app",
    screenshotUrl: "/projects/paper-trading.webp",
    illustrativeNote: "Illustrative 3D market model — no live prices or profit figures.",
    worldType: "trading",
  },
  {
    id: "blazze-overseas",
    num: "04",
    name: "Blazze Overseas LLP",
    plainEnglish:
      "A live company website for an Indian spice, grain, and pulse exporter with an interactive 3D homepage and WhatsApp ordering.",
    whatIBuilt:
      "Built and launched the live export company website featuring an animated 3D homepage, a catalogue of 24 products across 4 categories, contact and sample request forms, WhatsApp integration, and automatic email alerts.",
    techSummary:
      "Production client website featuring an animated 3D homepage, 24 products across 4 categories, sample requests, contact form, WhatsApp integration, and automatic email alerts.",
    highlights: ["Client work", "24 products", "4 categories"],
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "GSAP", "Three.js"],
    demoUrl: "https://blazze.world",
    screenshotUrl: "/projects/blazze.webp",
    clientLabel: "Client Work // Blazze Overseas LLP",
    isClientWork: true,
    worldType: "blazze",
  },
];

export const otherProjects: NetworkProject[] = [
  {
    id: "mtin-health-survey",
    name: "MTIN Health Survey App",
    plainEnglish:
      "A mobile app and two web dashboards that replaced paper nursing surveys and grading at CHARUSAT.",
    techSummary:
      "Team project with Nisarg Patel: Flutter student app, React admin & faculty panels on Supabase, 18-section digital survey, JSON form builder (57 academic forms), sketch canvas, Leaflet.js sanitation map, and CSV/Excel/PDF exports.",
    tags: ["Flutter", "Dart", "React", "Supabase", "Leaflet.js", "jsPDF"],
    demoUrl: "https://survey-form-health-care-app.vercel.app",
    demoLabel: "Admin",
    secondaryDemoUrl: "https://facultyevaluationpanel.vercel.app",
    secondaryDemoLabel: "Evaluation",
    githubUrl: "https://github.com/NisargPatel03/Survey_Form_HealthCare_App",
    category: "team",
    collaborator: "Nisarg Patel",
    inResume: true,
  },
  {
    id: "pos-saas",
    name: "Multi-Tenant SaaS POS Platform",
    plainEnglish:
      "A cash register and store manager for multiple shops that keeps working even offline.",
    techSummary:
      "Offline-first POS with Owner, Admin, and Cashier roles, IndexedDB + Service Worker sync, live sales dashboards, and custom store branding.",
    tags: ["React 18", "TypeScript", "Zustand", "TanStack Query", "Supabase", "IndexedDB"],
    demoUrl: "https://pos-web-app-murex.vercel.app",
    category: "personal",
    inResume: true,
  },
  {
    id: "crisisswarm",
    name: "CrisisSwarm",
    plainEnglish:
      "Six AI agents working together to coordinate disaster triage, rescue routes, and supplies.",
    techSummary:
      "Built for Microsoft Build AI Hackathon 2026 (Agent Swarms theme). Triage, Commander, Resource, Routing, Comms, and Reporter agents produce live triage and situation reports on Streamlit.",
    tags: ["Python", "Groq (Llama 3.3)", "Streamlit"],
    demoUrl: "https://microsoft-crisisswarm-vfwwvajug3auvjahqsga9u.streamlit.app",
    category: "personal",
    inResume: true,
  },
  {
    id: "vibenote-ai",
    name: "VibeNote AI",
    plainEnglish:
      "A meeting assistant that listens, converts speech to text, tracks mood, and emails a summary afterward.",
    techSummary:
      "Real-time meeting analytics bot listening via mic, Chrome tab-capture, or Playwright bots (Meet, Zoom, Teams) with Whisper STT, live sentiment/jargon tracking on Chart.js, SQLite, and LLM email summaries.",
    tags: ["Python", "Flask-SocketIO", "Whisper", "Chart.js", "SQLite", "Playwright"],
    status: "In Progress",
    category: "personal",
    inResume: true,
  },
  {
    id: "financeflow",
    name: "FinanceFlow",
    plainEnglish:
      "A personal money dashboard with AI-powered tips on your finances.",
    techSummary:
      "Personal finance dashboard using Node.js/Express, React, Supabase, and Gemini with OpenRouter as backup.",
    tags: ["Node.js", "Express", "React", "Supabase", "Gemini", "OpenRouter"],
    demoUrl: "https://finance-flow-with-ai-insights.vercel.app",
    category: "personal",
    inResume: true,
  },
  {
    id: "healthcompanion",
    name: "HealthCompanion",
    plainEnglish:
      "An AI helper that sorts health symptoms by urgency and lets you download a PDF summary.",
    techSummary:
      "Symptom triage assistant built with FastAPI, React, Groq Llama 3, and PDF report export.",
    tags: ["FastAPI", "React", "Groq (Llama 3)", "PDF"],
    githubUrl: "https://github.com/tejaspatel2255/HealthCompanion-AI-Triage-Assistant",
    category: "personal",
    inResume: true,
  },
  {
    id: "family-registry",
    name: "Family Registry App",
    plainEnglish:
      "A volunteer community mobile app that stores family blood groups to help find matching donors quickly in emergencies.",
    techSummary:
      "Volunteer community Flutter app with Admin, Operator, and Head of Family roles, Supabase Auth/RLS, 4-step validated registration, photo upload, 160+ country codes, offline draft save, and GitHub Actions APK builds.",
    tags: ["Flutter", "Dart", "Supabase", "Provider", "GoRouter"],
    githubUrl: "https://github.com/tejaspatel2255/family-registry",
    category: "volunteer",
    inResume: true,
  },
  {
    id: "codelens-ai",
    name: "CodeLens AI",
    plainEnglish:
      "An AI code intelligence tool for tracing execution, spotting bugs, and generating tests.",
    techSummary:
      "Full-stack code intelligence platform for tracing execution, spotting bugs, and generating tests.",
    tags: ["React", "Node.js", "Express", "Supabase", "Groq"],
    demoUrl: "https://code-lens-ai-gray.vercel.app",
    githubUrl: "https://github.com/tejaspatel2255/CodeLens-AI",
    category: "personal",
    inResume: true,
  },
  {
    id: "market-analysis",
    name: "Market Analysis",
    plainEnglish:
      "An AI chat assistant for exploring Indian and global stock market trends.",
    techSummary:
      "Stock analysis platform (not listed in current resume.pdf; pending verification).",
    tags: ["React", "TypeScript", "FastAPI"],
    category: "personal",
    inResume: false,
  },
  {
    id: "bitcoin-prediction",
    name: "Bitcoin Prediction",
    plainEnglish:
      "A forecasting app for exploring Bitcoin price trends with machine learning.",
    techSummary:
      "ML forecasting platform (not listed in current resume.pdf; pending verification).",
    tags: ["Python", "FastAPI", "Streamlit"],
    category: "personal",
    inResume: false,
  },
  {
    id: "explainable-ai-loan",
    name: "Explainable AI Loan Approval",
    plainEnglish:
      "A decision support tool that explains why a loan application is approved or flagged.",
    techSummary:
      "Explainable credit risk tool (not listed in current resume.pdf; pending verification).",
    tags: ["Python", "FastAPI", "Streamlit"],
    category: "personal",
    inResume: false,
  },
  {
    id: "ecolearn",
    name: "EcoLearn",
    plainEnglish:
      "A gamified environmental learning app for students and teachers.",
    techSummary:
      "Educational platform (not listed in current resume.pdf; pending verification).",
    tags: ["Next.js", "TypeScript", "Gemini API"],
    category: "personal",
    inResume: false,
  },
];
