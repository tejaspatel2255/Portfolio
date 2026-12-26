export interface LogEntry {
  id: string;
  type: "work" | "hackathon" | "education";
  period: string;
  role: string;
  organization: string;
  plainEnglish: string;
  techSummary: string;
  tags: string[];
}

// Ordered newest first
export const experienceLogs: LogEntry[] = [
  {
    id: "savaliya-pos",
    type: "work",
    period: "Jul 2025 – Present",
    role: "Freelance Full-Stack Developer (Team of 2)",
    organization: "Savaliya Ice Cream Parlor",
    plainEnglish:
      "I am currently building a live billing and Point-of-Sale system with a sales dashboard for a real ice cream parlor, and we are growing it into a larger platform.",
    techSummary:
      "Category-based order management, full billing and checkout flow, secure staff login, and live sales dashboard.",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Radix UI/shadcn", "Supabase"],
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
    id: "sciecore-internship",
    type: "work",
    period: "May 2025 – Jun 2025",
    role: "Graduate Intern – Website Developer",
    organization: "Sciecore Consultancy Services, Ahmedabad",
    plainEnglish:
      "I built a full-stack web app called Commodity Gold & Silver – Live Rate Display using React and Node.js.",
    techSummary:
      'Built full-stack web app "Commodity Gold & Silver – Live Rate Display" using React and Node.js.',
    tags: ["React", "Node.js"],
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
