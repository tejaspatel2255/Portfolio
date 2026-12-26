# v2-system Architecture Plan

## Baseline State (Recorded on `v2-system`)
- **Dependencies installed:** `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `@types/three`.
- **`npm run lint`:** 2 errors (`react-hooks/set-state-in-effect` in `components/sections/Navigation.tsx:113` and `components/ui/AnimationProvider.tsx:36`), 1 warning (`@typescript-eslint/no-unused-vars` in `components/sections/Projects.tsx:203`).
- **`npm run build`:** Failed with `TurbopackInternalError` (existing `.next/node_modules/prettier-...` junction point; `os error 80`).

---

## Component Classification

### `components/sections/`
| Component | Status | Notes |
|---|---|---|
| `Navigation.tsx` | **REWRITE** | Minimal header with audience switcher (`Hiring` / `Client` / `Exploring`), `Ctrl+K` trigger, and scene indicator. |
| `Hero.tsx` | **REWRITE** | Scene 1 (**Request**): name, role, "Scroll to start", optional 3-choice audience selector. |
| `Projects.tsx` | **REWRITE** | Split into Scene 2 (**Flagships** — 4 full-screen 3D worlds) and Scene 3 (**Network** — connected nodes for other projects), with plain-English intro + "For developers" toggle. |
| `Experience.tsx` | **REWRITE** | Scene 4 (**Logs**): experience, hackathons, and education as system logs. |
| `Skills.tsx` | **REWRITE** | Scene 5 (**Stack**): skills and certifications as system layers. |
| `About.tsx` | **REWRITE** | Scene 6 (**Developer**): about + portrait, tailored to audience mode. |
| `Contact.tsx` | **REWRITE** | Scene 7 (**Response**): contact form (`/api/contact`), WhatsApp/resume CTA based on audience mode. |
| `Services.tsx` | **DELETE** | Replaced by audience-aware framing in Request/Flagships/Response scenes. |

### `components/ui/`
| Component | Status | Notes |
|---|---|---|
| `AgentCliModal.tsx` | **KEEP** | `Ctrl+K` terminal modal (required by `SPEC.md`). |
| `AnimationProvider.tsx` | **REWRITE** | Keep Lenis + GSAP ScrollTrigger sync, fix `setState` in effect lint error, integrate scroll progress for 3D camera/packet. |
| `Button.tsx` | **REWRITE** | Restyle to `#000` / `#F5F5F5` / `#3DF5C5` sharp/minimal system aesthetic. |
| `Heading.tsx` | **REWRITE** | Restyle for `Archivo` wide uppercase display typography. |
| `Icons.tsx` | **KEEP** | Reuse SVG/icon helpers where needed. |
| `ScrollProgressBar.tsx` | **KEEP** | Thin `#3DF5C5` progress bar or adapt to system packet progress. |
| `WhatsAppButton.tsx` | **KEEP** | Used for Client audience mode / Response scene. |
| `CustomCursor.tsx` | **DELETE** | Explicitly forbidden by `SPEC.md` ("no custom cursor"). |
| `InteractiveCanvas.tsx` | **DELETE** | Replaced by Three.js / R3F `<SystemCanvas />`. |
| `SectionWrapper.tsx` | **DELETE** | Replaced by full-screen scene containers. |

---

## New Folder Structure

```text
app/
  api/contact/route.ts        # KEEP: Resend contact endpoint
  globals.css                 # REWRITE: #000 bg, #F5F5F5 text, #8A8F98 muted, #3DF5C5 accent
  layout.tsx                  # REWRITE: Archivo & IBM Plex Mono via next/font, SEO metadata
  opengraph-image.tsx         # KEEP
  page.tsx                    # REWRITE: Continuous 7-scene scroll + fixed 3D SystemCanvas
  robots.ts                   # KEEP
  sitemap.ts                  # KEEP

components/
  canvas/                     # NEW: Procedural Three.js / R3F 3D system
    SystemCanvas.tsx          # Fixed full-screen R3F Canvas + Postprocessing + WebGL fallback
    DataPacket.tsx            # Glowing request packet following scroll path
    CameraRig.tsx             # Scroll-driven camera flight (no scroll-jacking)
    worlds/                   # 4 procedural 3D worlds for Flagship projects
      FlagshipWorld1.tsx
      FlagshipWorld2.tsx
      FlagshipWorld3.tsx
      FlagshipWorld4.tsx
    NetworkNodes.tsx          # 3D connected nodes for Scene 3 (Network)
  scenes/                     # NEW: 7 full-screen HTML overlay scenes
    SceneRequest.tsx          # 1. Request (Hero + audience selector)
    SceneFlagships.tsx        # 2. Flagships (4 full-screen project overlays + "For developers" toggle)
    SceneNetwork.tsx          # 3. Network (other projects)
    SceneLogs.tsx             # 4. Logs (experience, hackathons, education)
    SceneStack.tsx            # 5. Stack (skills & certifications layers)
    SceneDeveloper.tsx        # 6. Developer (about + portrait)
    SceneResponse.tsx         # 7. Response (contact form + audience CTA)
  ui/
    AgentCliModal.tsx         # KEEP: Ctrl+K terminal
    AnimationProvider.tsx     # REWRITE: Lenis + GSAP ScrollTrigger + reduced-motion
    AudienceContext.tsx       # NEW: Hiring / Client / Exploring state
    Button.tsx                # REWRITE
    Header.tsx                # REWRITE: Minimal header + audience switcher + Ctrl+K
    Heading.tsx               # REWRITE
    Icons.tsx                 # KEEP
    ScrollProgressBar.tsx     # KEEP
    WhatsAppButton.tsx        # KEEP

data/
  site.ts                     # REWRITE/EXPAND: Truthful data from public/resume.pdf + audience variants

lib/
  useMediaQuery.ts            # KEEP
  utils.ts                    # KEEP
```
