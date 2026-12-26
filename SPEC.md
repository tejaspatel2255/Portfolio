PROJECT: Complete UI rebuild of Tejas Patel's portfolio.
STACK (keep): Next.js 16 App Router, React 19, TypeScript, Tailwind v4, GSAP ScrollTrigger, Lenis, Framer Motion, Resend.
ADD: three, @react-three/fiber, @react-three/drei, @react-three/postprocessing.

CONCEPT: "Inside the System". The page is one continuous flight through a living software
system that I built. A single glowing request (a data packet) travels through it, and the camera
follows as the user scrolls. Each flagship project is its own 3D world, shaped by what the
project actually does. The journey ends when the request gets its response (contact).
Inspiration is the cinematic style of spacex.com: full-screen scenes, huge uppercase type,
very few words per screen, one main action per screen. No space or rocket theme. Do NOT copy
SpaceX logos, images, videos, text, fonts or layout code. Everything must be original.

SCENES, in order:
 1 Request      name, role, "Scroll to start"
 2 Flagships    4 project worlds, one full screen each
 3 Network      all other projects as connected nodes
 4 Logs         experience, hackathons, education
 5 Stack        skills and certifications, as layers of the system
 6 Developer    about + portrait
 7 Response     contact

AUDIENCE: HR, business clients, developers and people who are not technical at all.
- Signature idea: "Don't just read my work. Try it."
- The opening screen offers three optional choices: "I'm hiring", "I need something built",
  "Just exploring". Scrolling without choosing works and means "Just exploring".
  The choice changes the text emphasis, project order and final button, never the facts.
  It can be switched at any time from the header.
    Hiring: role sought, skills, experience, CGPA, resume download.
    Client: what I can build, client work (Blazze, Savaliya), WhatsApp enquiry.
    Exploring: the demos and stories.
- Plain English first. Every project opens with one sentence a school student understands.
  Technical detail sits behind a "For developers" toggle.

DESIGN: background #000, text #F5F5F5, muted #8A8F98, one accent #3DF5C5. No card grids,
no neo-brutalist boxes, no marquees, no custom cursor, no purple gradients, no glassmorphism.
Display font: Archivo (wide, uppercase). Data font: IBM Plex Mono. Load with next/font.

RULES:
- Read AGENTS.md and the matching guide in node_modules/next/dist/docs/ before writing code.
- All content comes from data/*.ts. Never invent metrics, results, clients or testimonials.
  public/resume.pdf is the source of truth.
- Real HTML text over the canvas (SEO and screen readers). No important text inside WebGL.
- No scroll-jacking: native scroll drives the animation; the user can always scroll freely.
- Animate transform, opacity and shader uniforms only.
- Support prefers-reduced-motion and devices without WebGL with a static version.
- 3D objects are procedural (geometry and shaders). No downloaded models or textures without a
  licence I have approved.
- Keep /api/contact, SEO metadata, sitemap, robots and the Ctrl+K terminal working.
- At the end of each task run npm run lint and npm run build, fix errors, check in the browser
  at 1440px and 390px wide, and report what you changed and what is still weak.