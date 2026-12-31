Read SPEC.md, AGENTS.md, app/page.tsx, components/ and lib/scrollProgress.ts. Change no code yet.
Tell me which animations already exist. Then create a branch "animations" and append to SPEC.md:

ANIMATION RULES
- Use the existing GSAP ScrollTrigger, Lenis and React Three Fiber. Add no new libraries.
- Animate transform, opacity, clip-path and 3D values only.
- With prefers-reduced-motion, show everything as static content.
- Never hide content permanently: jumping by header link must still show it.
- No scroll-jacking, custom cursor, particles or marquees.
- Keep existing content, the contact form and SEO unchanged.
- After each phase run npm run lint and npm run build, then check 1440px and 390px.

Wait for my approval.