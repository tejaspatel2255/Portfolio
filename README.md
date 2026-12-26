# Tejas Patel — Portfolio (`Inside the System`)

Interactive 3D & plain-English portfolio built around a continuous scroll-driven flight through a live software system. Designed for recruiters, engineering managers, business clients, and non-technical visitors.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling & Fonts:** Tailwind CSS v4 · `Archivo` & `IBM Plex Mono` (`next/font/google`)
- **3D & Motion:** Three.js · `@react-three/fiber` · `@react-three/drei` · `@react-three/postprocessing` · GSAP ScrollTrigger · Lenis · Framer Motion
- **Contact API:** Resend (`/api/contact`) with server-side validation, rate limiting, and honeypot protection

---

## Architecture & Scenes

1. **01 / Request (`SceneRequest`):** Instant first-paint hero (`TEJAS PATEL`), optional audience selector (`I'm hiring` / `I need something built` / `Just exploring`), scrubbed data packet launch, and `Next: ERP Nexus →` teaser.
2. **02 / Flagships (`SceneFlagships` + `FlagshipWorlds`):** Four pinned flagship projects with bespoke scroll-driven 3D worlds, real captured WebP screenshots (`public/projects/`), `"For developers"` toggles, and playable `"Simplified simulation"` demos (`ErpDemo`, `ScreenGuardDemo`, `PaperTradingDemo`).
3. **03 / Network (`SceneNetwork` + `CrisisSwarmDemo`):** Other projects as interactive connected nodes (with **CrisisSwarm** splitting into 6 agents on hover/tap/focus), a plain list view toggle, and a 6-agent CrisisSwarm simulation.
4. **04 / Logs (`SceneLogs`):** Newest-first experience, hackathons, and education from `data/experience.ts`.
5. **05 / Stack (`SceneStack` + `StackLayers3D`):** Six 3D stacked layers separating on scroll plus verified certifications (`data/skills.ts`, `data/certifications.ts`).
6. **06 / Developer (`SceneDeveloper`):** Bio, CGPA (`8.97`), location, and transparent portrait cutout (`public/images/portrait-cutout.png`).
7. **07 / Response (`SceneResponse`):** Packet return, tried-simulations tracker, audience-matched CTA, direct channels (Email, WhatsApp, LinkedIn, GitHub, Resume), `/api/contact` form, and **Request Complete** replay.

---

## Project Structure

```text
app/
  api/contact/route.ts       # Resend POST handler (validation, rate limit, honeypot)
  globals.css                # #000000 / #F5F5F5 / #8A8F98 / #3DF5C5 tokens
  layout.tsx                 # Archivo & IBM Plex Mono fonts, SEO metadata, JSON-LD
  opengraph-image.tsx        # Dynamic OG image (1200x630)
  page.tsx                   # 7-scene composition + SystemCanvasLoader
components/
  canvas/                    # R3F Canvas (ssr: false), CameraRig, DataPacket, SystemGrid, StackLayers3D, FlagshipWorlds
  demos/                     # Playable Simplified Simulations (ERP, ScreenGuard, Paper Trading, CrisisSwarm)
  scenes/                    # 7 HTML overlay scenes (Request -> Response)
  ui/                        # Header, SideHud, AudienceContext, System Console (Ctrl+K), AnimationProvider
data/
  projects.ts                # Flagship & other projects (sourced from public/resume.pdf)
  experience.ts              # Newest-first work, hackathons & education logs
  skills.ts                  # 6 skill layers
  certifications.ts          # Verified certifications
  site.ts                    # Contact, social URLs, and bio
lib/
  scrollProgress.ts          # Ref-based GSAP ScrollTrigger progress (0 react re-renders/frame)
  sound.ts                   # Optional Web Audio feedback (OFF by default)
public/
  resume.pdf                 # Source-of-truth resume
  images/portrait-cutout.png # Transparent portrait cutout
  projects/                  # Real WebP flagship screenshots
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (append `?debug` to inspect FPS and scroll progress).

### Environment Variables (`.env.local`)
- `RESEND_API_KEY`: Resend API key for `/api/contact`
- `CONTACT_TO_EMAIL`: Recipient email address for contact submissions
- `NEXT_PUBLIC_SITE_URL`: Canonical site URL for metadata, sitemap, and OG image
