PROJECT: Replace the whole UI of my portfolio. Discard any earlier theme (space, rocket,
system network, neo-brutalist, visitor-type chooser, mini games).

WHO I AM: final-year B.Tech CSE student looking for a Software Engineer role, full-stack or
AI-focused. A recruiter must learn my role, best work and how to contact me within 10 seconds.

CONCEPT: "Built and Shipped". A premium product page, where the product is my engineering work.
Proof comes from large real screenshots and short facts. One signature 3D idea: a software
product shown as four solid layers (Interface, API, AI, Database) that separate as
the user scrolls, then come back together at the end.

DESIGN:
- Light theme. Background #F7F6F2, text #111113, muted #5F6066, one accent #2743E3.
- Fonts: Instrument Sans (headings and body), JetBrains Mono (small labels only).
- Lots of white space, 12-column grid, sentence case, headings up to about 96px.
- No neon, particles, star fields, terminal styling, custom cursor, marquees, skill bars,
  gradient blobs or card walls.

PAGE ORDER:
 1 Hero          name, role, one sentence, "View work" and "Resume", 3D layers on the right
 2 Proof strip   4 facts from the resume
 3 Featured work ERP Nexus, ScreenGuard, Paper Trading, Blazze Overseas
 4 How I build   the 3D layers separate; each shows the skills used in it
 5 Experience    internships, freelance, hackathons, education
 6 More projects a compact, filterable list
 7 About         portrait, short bio, certifications
 8 Contact

STACK: keep Next.js, React, TypeScript, Tailwind, GSAP, Lenis, Resend. Use React Three Fiber
only for the layers.

RULES:
- Read AGENTS.md and the matching guide in node_modules/next/dist/docs/ before writing code.
- All content lives in data/*.ts. public/resume.pdf is the source of truth. Invent nothing.
- Real screenshots only. No fake dashboards or made-up numbers.
- Native scrolling. Every section readable without animation.
- Support reduced motion, no WebGL, keyboard use and 390px screens.
- Keep /api/contact and SEO metadata working.
- After each task run lint and build, check 1440px and 390px, and show screenshots.