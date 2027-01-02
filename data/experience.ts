export interface LogEntry {
  id: string;
  type: "work" | "hackathon" | "education";
  period: string;
  startDate?: string;
  role: string;
  organization: string;
  plainEnglish: string;
  techSummary: string;
  tags: string[];
}

// Ordered newest first
export const experienceLogs: LogEntry[] = [
  {
    id: "sciecore-sde1",
    type: "work",
    period: "Jul 2026 – Dec 2026",
    startDate: "2026-07",
    role: "SDE-I Intern",
    organization: "Sciecore Consultancy Services, Ahmedabad",
    plainEnglish:
      "Built and deployed ERP Nexus, a 13-module manufacturing and supply-chain ERP system with a 59-table PostgreSQL database, role-based access for 45 actions, JWT login with httpOnly refresh cookies, parameterized queries, and login rate limiting.",
    techSummary:
      "ERP Nexus (13 modules, 59 PostgreSQL tables, React, Node.js, Express) with RBAC across 45 actions, JWT httpOnly refresh tokens, parameterized queries, and login attempt limits.",
    tags: ["React", "Node.js", "Express", "PostgreSQL", "JWT Auth", "RBAC"],
  },
  {
    id: "meta-hackathon",
    type: "hackathon",
    period: "Oct – Nov 2026",
    role: "Participant (Top 20,000 of 33,979 Applicants)",
    organization: "Meta Global AI Developer Hackathon",
    plainEnglish:
      "I was selected among 20,000 participants from 157 countries and submitted ScreenGuard in the Indie Developer Track alongside 5,367 projects.",
    techSummary:
      "Built ScreenGuard, a real-time AI procedure supervisor using React 19, FastAPI, Groq vision checks, Pydantic, and SHA-256 frame caching.",
    tags: ["React 19", "FastAPI", "Python", "Groq", "Playwright"],
  },
  {
    id: "mtin-internship",
    type: "work",
    period: "May 2026 – Jul 2026",
    startDate: "2026-05",
    role: "Mobile & Full-Stack Developer (In-House Internship)",
    organization: "MTIN & CSPIT, CHARUSAT, Changa",
    plainEnglish:
      "Working with teammate Nisarg Patel, I built a Flutter app and two React panels that replaced paper nursing surveys and paper grading for B.Sc. Nursing students.",
    techSummary:
      "Flutter student app + React admin and faculty panels on one Supabase backend. Built an 18-section survey, JSON form builder generating 57 academic forms (22 NUR 303, 35 NUR 401), sketch canvas, Leaflet.js sanitation risk map, Excel bulk sign-up, rubric grading, and CSV/Excel/PDF exports.",
    tags: ["Flutter", "Dart", "React", "Supabase", "Leaflet.js", "jsPDF"],
  },
  {
    id: "blazze-freelance",
    type: "work",
    period: "Mar 2026 – Jul 2026",
    startDate: "2026-03",
    role: "Freelance Full-Stack Developer",
    organization: "Blazze Overseas LLP (Gujarat)",
    plainEnglish:
      "I built and launched blazze.world, a live export company website with an animated 3D homepage, 24 products across 4 categories, and WhatsApp enquiries.",
    techSummary:
      "Animated 3D homepage and catalogue of 24 products across 4 categories with contact form, sample requests, WhatsApp integration, and automatic email alerts.",
    tags: ["Next.js 16", "React 19", "TypeScript", "GSAP", "Three.js", "Framer Motion"],
  },
  {
    id: "microsoft-hackathon",
    type: "hackathon",
    period: "2026",
    role: "Participant (Agent Swarms Theme)",
    organization: "Microsoft Build AI Hackathon 2026",
    plainEnglish:
      "I built CrisisSwarm, a system where six AI agents work together to coordinate disaster triage, resource plans, and situation reports.",
    techSummary:
      "Six-agent disaster response network (Triage, Commander, Resource, Routing, Comms, Reporter) with live Streamlit dashboard.",
    tags: ["Python", "Groq (Llama 3.3)", "Streamlit"],
  },
  {
    id: "savaliya-pos",
    type: "work",
    period: "Jul 2025 – Dec 2025",
    startDate: "2025-07",
    role: "Freelance Full-Stack Developer (Team of 2)",
    organization: "Savaliya Ice Cream Parlor",
    plainEnglish:
      "Built a billing and Point-of-Sale system with a live sales dashboard, order management, checkout, and secure staff login. The shop is setting it up and already uses it at times.",
    techSummary:
      "Category-based order management, full billing and checkout flow, secure staff login, and live sales dashboard.",
    tags: ["React", "TypeScript", "Supabase"],
  },
  {
    id: "sciecore-internship",
    type: "work",
    period: "May 2025 – Jun 2025",
    startDate: "2025-05",
    role: "Summer Intern, Website Developer",
    organization: "Sciecore Consultancy Services, Ahmedabad",
    plainEnglish:
      "Built a gold and silver rate web app showing auto-updating simulated rates by purity and weight, plus user sign-up/login, photo-upload profiles, and practice trading with virtual balance, stop-loss and target levels, brokerage charges, and trade history.",
    techSummary:
      "Full-stack web app (React, Node.js, Express) with live simulated commodity rates, auth, photo upload profiles, virtual balance practice trading, stop-loss/target levels, brokerage calculations, and trade history.",
    tags: ["React", "Node.js", "Express"],
  },
  {
    id: "charusat-btech",
    type: "education",
    period: "2023 – 2027 (Expected)",
    role: "B.Tech, Computer Science & Engineering (CGPA: 8.97)",
    organization: "Charotar University of Science and Technology (CHARUSAT)",
    plainEnglish:
      "I am a final-year Computer Science & Engineering undergraduate at CHARUSAT maintaining an 8.97 CGPA.",
    techSummary:
      "Bachelor of Technology in Computer Science & Engineering (CGPA: 8.97). Prior schooling: Class XII CBSE 70.2% (2023) at Altius Fortius High School, Nadiad; Class X CBSE 75.16% (2021) at Euro School Foundation, Nadiad.",
    tags: ["CGPA 8.97", "Data Structures & Algorithms", "Full-Stack", "AI/ML"],
  },
];
