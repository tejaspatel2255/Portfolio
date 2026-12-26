export const name = "Tejas Patel";
export const role = "Software & Applied AI Systems Engineer";
export const location = "Nadiad, Gujarat, India";
export const email = "tejaspatel22505@gmail.com";
export const whatsappNumber = "919104988163";
export const linkedinUrl = "https://www.linkedin.com/in/pateltejasd";
export const githubUrl = "https://github.com/tejaspatel2255";
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://tejaspatel2255.vercel.app";
export const resumePath = "/resume.pdf";

export const siteConfig = {
  name,
  role,
  location,
  email,
  whatsappNumber,
  linkedinUrl,
  githubUrl,
  siteUrl,
  resumePath,
};

export interface FlagshipProject {
  id: string;
  num: string;
  name: string;
  plainEnglish: string;
  techSummary: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  clientLabel?: string;
  worldType: "trading" | "codelens" | "pos" | "crisisswarm";
}

export interface NetworkProject {
  id: string;
  name: string;
  plainEnglish: string;
  techSummary: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  clientLabel?: string;
  isClientWork?: boolean;
}

export interface LogEntry {
  id: number;
  type: "work" | "achievement" | "education";
  period: string;
  role: string;
  company: string;
  plainEnglish: string;
  techSummary: string;
  tags: string[];
}

export interface StackLayer {
  id: string;
  layer: string;
  plainEnglish: string;
  items: { name: string; context: string }[];
}

export const flagshipProjects: FlagshipProject[] = [
  {
    id: "paper-trading",
    num: "01",
    name: "AI Paper Trading",
    plainEnglish:
      "Practice buying and selling Indian stocks with fake money and an AI helper that suggests when to buy or sell.",
    techSummary:
      "Virtual NSE/BSE trading simulator with ₹10,00,000 virtual capital, real-time quotes/charts, and a Random Forest signal engine predicting Buy/Hold/Sell calls.",
    tags: ["React", "FastAPI", "Python", "Supabase", "scikit-learn", "Recharts"],
    githubUrl: "https://github.com/tejaspatel2255/AI-Powered-Paper-Trading-Web-App",
    demoUrl: "https://ai-powered-paper-trading-web-app.vercel.app/",
    worldType: "trading",
  },
  {
    id: "codelens-ai",
    num: "02",
    name: "CodeLens AI",
    plainEnglish:
      "Watch your code run step by step, spot bugs automatically, and fix them with one click.",
    techSummary:
      "Full-stack AI code-intelligence platform with live memory visualizer, defect scanner with 1-click fix, automated test generator, multi-language transpiler, and Groq Llama 3.3 70B assistant.",
    tags: ["React 18", "Node.js", "Express", "Supabase", "Groq Llama 3.3 70B"],
    githubUrl: "https://github.com/tejaspatel2255/CodeLens-AI",
    demoUrl: "https://code-lens-ai-gray.vercel.app/",
    worldType: "codelens",
  },
  {
    id: "pos-saas",
    num: "03",
    name: "Universal SaaS POS",
    plainEnglish:
      "A cash register and store manager that keeps working even when the internet goes out.",
    techSummary:
      "Multi-tenant SaaS point-of-sale platform with offline-first billing (IndexedDB + Service Worker/PWA), RBAC, real-time sales dashboards, and per-store theme customization.",
    tags: ["React 18", "TypeScript", "Zustand", "TanStack Query", "Supabase", "PWA"],
    githubUrl: "https://github.com/tejaspatel2255/POS-Web-App",
    demoUrl: "https://pos-web-app-murex.vercel.app/",
    worldType: "pos",
  },
  {
    id: "crisisswarm",
    num: "04",
    name: "CrisisSwarm",
    plainEnglish:
      "Six AI agents working together like an emergency response team to coordinate rescue and supplies.",
    techSummary:
      "Multi-agent disaster-response system (Microsoft Build AI Hackathon 2026) where Commander, Triage, Resource, Routing, Comms, and Reporter agents coordinate in real time.",
    tags: ["Python", "Groq Llama 3.3", "Streamlit", "Docker", "Agent Swarms"],
    githubUrl: "https://github.com/tejaspatel2255/Mircosoft-crisisswarm",
    demoUrl: "https://mircosoft-crisisswarm-4tt3i7yffmkwvdn6w9kiv7.streamlit.app/",
    worldType: "crisisswarm",
  },
];

export const networkProjects: NetworkProject[] = [
  {
    id: "blazze",
    name: "Blazze Overseas LLP",
    plainEnglish:
      "An export website for spices, grains, and pulses with instant WhatsApp ordering.",
    techSummary:
      "Production export platform (blazze.world) with 3D product catalog, ISO/FSSAI/APEDA certifications, and WhatsApp lead dispatch.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Three.js", "GSAP"],
    demoUrl: "https://blaze-overseas-llp.vercel.app/",
    clientLabel: "Client Work // Blazze Overseas LLP",
    isClientWork: true,
  },
  {
    id: "financeflow",
    name: "FinanceFlow",
    plainEnglish:
      "A personal money tracker where you can ask plain questions about your spending.",
    techSummary:
      "Cashflow analytics, natural-language spending queries, branded PDF statement exports, and multi-model AI fallback via OpenRouter.",
    tags: ["React", "Node.js", "Supabase", "OpenRouter", "Recharts"],
    githubUrl: "https://github.com/tejaspatel2255/FinanceFlow-with-AI-insights",
    demoUrl: "https://finance-flow-with-ai-insights.vercel.app/",
  },
  {
    id: "ecolearn",
    name: "EcoLearn",
    plainEnglish:
      "A game-like learning app for students and teachers focused on the environment.",
    techSummary:
      "Role-based (Student/Teacher/Admin) platform with interactive lessons, badges, leaderboards, and a Gemini-powered hint-only eco-tutor.",
    tags: ["Next.js", "React 19", "TypeScript", "MongoDB", "Gemini API"],
    githubUrl: "https://github.com/tejaspatel2255/ecolearn",
    demoUrl: "https://ecolearn-frontend-delta.vercel.app/",
  },
  {
    id: "market-analysis",
    name: "Market Analysis AI",
    plainEnglish:
      "A chat assistant that explains Indian and global stock market trends.",
    techSummary:
      "AI market analyst chat agent for real-time insight on Indian and global markets using FastAPI and LangChain.",
    tags: ["React", "TypeScript", "FastAPI", "LangChain"],
    githubUrl: "https://github.com/tejaspatel2255/Market-Analysis",
  },
  {
    id: "health-companion",
    name: "HealthCompanion",
    plainEnglish:
      "An educational health-check chat that asks smart questions and exports a summary.",
    techSummary:
      "Educational AI health-triage companion with optional vitals input, Web Speech API, and structured jsPDF summaries.",
    tags: ["React", "FastAPI", "Groq Llama 3", "jsPDF"],
    githubUrl: "https://github.com/tejaspatel2255/HealthCompanion-AI-Triage-Assistant",
  },
  {
    id: "bitcoin-prediction",
    name: "Bitcoin Prediction App",
    plainEnglish:
      "Predicts Bitcoin price trends by combining three different forecasting models.",
    techSummary:
      "Ensemble ML forecasting platform (Prophet + LSTM + Random Forest) with AI-generated market reports on Streamlit.",
    tags: ["Python", "TensorFlow", "Prophet", "scikit-learn", "FastAPI"],
    githubUrl: "https://github.com/tejaspatel2255/Bitcoin-Prediction",
  },
  {
    id: "explainable-ai",
    name: "Explainable AI Loan System",
    plainEnglish:
      "Shows clearly why a loan was approved or denied, and checks for fairness.",
    techSummary:
      "Credit-decision support system with SHAP/LIME/counterfactual explanations, fairness auditing, and governance model cards.",
    tags: ["Python", "XGBoost", "SHAP/LIME", "FastAPI", "Streamlit"],
    githubUrl: "https://github.com/tejaspatel2255/Explainable-AI-Loan-Approval_Decision",
  },
];

export const logEntries: LogEntry[] = [
  {
    id: 1,
    type: "work",
    period: "May 2026 – Jul 2026",
    role: "Mobile & Full-Stack Developer (In-House Internship)",
    company: "MTIN & CSPIT, CHARUSAT",
    plainEnglish:
      "Built a digital survey and form system used to generate 57 academic evaluation forms with live risk maps.",
    techSummary:
      "Built digital household survey and form builder with Flutter and React. Implemented live risk dashboards, Leaflet.js sanitation mapping, and automated CSV/PDF clinical exports.",
    tags: ["Flutter", "React", "Supabase", "Leaflet.js", "jsPDF"],
  },
  {
    id: 2,
    type: "work",
    period: "Mar 2026 – Jul 2026",
    role: "Freelance Full-Stack Developer",
    company: "Blazze Overseas LLP",
    plainEnglish:
      "Built and launched a live export website with a 3D product catalog and WhatsApp ordering.",
    techSummary:
      "Architected and deployed production export company website (blazze.world) featuring interactive 3D product catalog across 4 categories, WhatsApp lead dispatch flow, and automated email alerts.",
    tags: ["Next.js", "React 19", "TypeScript", "GSAP", "Three.js"],
  },
  {
    id: 3,
    type: "achievement",
    period: "Oct – Nov 2026",
    role: "Hackathon Participant (Global Top 20K)",
    company: "Meta Global AI Developer Hackathon",
    plainEnglish:
      "Selected among 20,000 participants from 33,979 applicants; built ScreenGuard, an AI that watches a task and guides you.",
    techSummary:
      "Engineered ScreenGuard—a real-time visual AI procedure supervisor powered by Groq Llama 3.3 and vision state machines in the Indie Developer Track.",
    tags: ["FastAPI", "Python", "Groq", "Llama 3.3", "Playwright", "React 19"],
  },
  {
    id: 4,
    type: "achievement",
    period: "2026",
    role: "Hackathon Participant",
    company: "Microsoft Build AI Hackathon 2026",
    plainEnglish:
      "Built CrisisSwarm, a six-agent AI system for coordinating disaster response in real time.",
    techSummary:
      "Engineered CrisisSwarm for Agent Swarms track: an autonomous six-agent disaster response network coordinating triage, routing, resource management, and situational dashboards.",
    tags: ["Python", "Groq", "Llama 3.3", "Streamlit", "Agent Swarms"],
  },
  {
    id: 5,
    type: "education",
    period: "2023 – 2027 (Expected)",
    role: "B.Tech in Computer Science & Engineering (CGPA: 8.97)",
    company: "Charotar University of Science and Technology (CHARUSAT)",
    plainEnglish:
      "Studying Computer Science & Engineering with an 8.97 CGPA.",
    techSummary:
      "Core coursework in Data Structures, Algorithms, Database Management Systems, Computer Networks, and Full-Stack Engineering.",
    tags: ["Data Structures", "Algorithms", "PostgreSQL", "System Design"],
  },
];

export const stackLayers: StackLayer[] = [
  {
    id: "01",
    layer: "01 / INTERFACE LAYER",
    plainEnglish: "What users see and interact with.",
    items: [
      { name: "React", context: "Component-driven UIs with complex state systems." },
      { name: "Next.js", context: "App Router, SSR, ISR, and Turbopack." },
      { name: "TypeScript", context: "End-to-end type safety across client and API." },
      { name: "Tailwind CSS", context: "Utility-first design systems and responsive layouts." },
      { name: "Three.js / R3F", context: "Procedural 3D scenes, shaders, and scroll-linked cameras." },
    ],
  },
  {
    id: "02",
    layer: "02 / APPLICATION & DATA LAYER",
    plainEnglish: "Servers, APIs, and databases that power the app.",
    items: [
      { name: "Node.js / Express", context: "RESTful APIs, auth middlewares, and async services." },
      { name: "FastAPI (Python)", context: "High-speed Python APIs for AI and ML workloads." },
      { name: "PostgreSQL", context: "Relational schemas, indexing, and query optimization." },
      { name: "Supabase", context: "Real-time Postgres, auth flows, and storage buckets." },
    ],
  },
  {
    id: "03",
    layer: "03 / INTELLIGENCE LAYER",
    plainEnglish: "AI models, agents, and machine learning.",
    items: [
      { name: "Python", context: "Data pipelines, ML models, and agent orchestration." },
      { name: "LangChain", context: "Tool-calling pipelines, LLM chains, and memory." },
      { name: "LLMs / APIs", context: "Gemini, Groq (Llama 3.3), and OpenRouter." },
      { name: "scikit-learn / XGBoost", context: "Forecasting, classification, and SHAP/LIME." },
    ],
  },
  {
    id: "04",
    layer: "04 / INFRASTRUCTURE LAYER",
    plainEnglish: "How code is tested, shipped, and kept running.",
    items: [
      { name: "Git / GitHub", context: "Branching workflows, PRs, and version control." },
      { name: "Vercel", context: "CI/CD pipelines and edge deployments." },
      { name: "Docker", context: "Containerized full-stack environments." },
      { name: "Postman", context: "API testing and contract verification." },
    ],
  },
];

export const aboutData = {
  headline: "SYSTEM ARCHITECT",
  plainEnglish:
    "I build fast web apps and practical AI systems. My rule is simple: don't just read my work—try it.",
  bio: "I am a Computer Science & Engineering undergraduate at CHARUSAT (CGPA 8.97) based in Nadiad, Gujarat. I engineer end-to-end web applications with TypeScript and Next.js, and build custom agentic AI systems with Python and LLM graphs.",
  hiringNote:
    "Seeking Software Engineering / Applied AI roles. Available for full-time or internship opportunities.",
  clientNote:
    "Available for freelance full-stack web apps, 3D product experiences, and custom AI integrations.",
};
