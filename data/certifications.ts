export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

// Ordered newest first
export const certifications: Certification[] = [
  {
    id: "anthropic-claude-101",
    title: "Claude 101",
    issuer: "Anthropic",
    date: "Nov 2026",
  },
  {
    id: "ibm-cybersecurity",
    title: "Cybersecurity Fundamentals (Specialization)",
    issuer: "IBM, on Coursera",
    date: "Mar 2026",
  },
  {
    id: "ibm-devops-cloud",
    title: "IBM DevOps, Cloud, and Agile Foundations (Specialization)",
    issuer: "IBM, on Coursera",
    date: "Feb 2026",
  },
  {
    id: "packt-mern",
    title: "MERN Stack Front to Back: Full Stack React, Redux & Node.js (Specialization)",
    issuer: "Packt, on Coursera",
    date: "Aug 2025",
  },
  {
    id: "ibm-ml-python",
    title: "Machine Learning with Python",
    issuer: "IBM, on Coursera",
    date: "Aug 2025",
  },
  {
    id: "nptel-dsa-daa",
    title: "Data Structures and Algorithms (2024); Design and Analysis of Algorithms (2025)",
    issuer: "NPTEL",
    date: "2024 – 2025",
  },
];
