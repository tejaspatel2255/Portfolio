# Tejas Patel — Portfolio (`Built and Shipped`)

A clean, product-style engineering portfolio for **Tejas Patel** (final-year B.Tech Computer Science student, CGPA 8.97, seeking full-stack or AI-focused Software Engineer roles).

---

## Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling & Fonts:** Tailwind CSS v4 · `Instrument Sans` & `JetBrains Mono` (`next/font/google`)
- **3D & Motion:** Three.js · `@react-three/fiber` (used exclusively for the 4 solid architecture layers) · GSAP ScrollTrigger · Lenis
- **Contact API:** Resend (`/api/contact`) with validation, rate limiting, and honeypot protection

---

## Page Structure

1. **Hero:** Name, role, summary, `View work` & `Resume` actions, and the 4 stacked 3D layers (`Interface`, `API`, `AI`, `Database`).
2. **Proof strip:** Four verified resume metrics.
3. **Featured work:** ERP Nexus, ScreenGuard, AI-Powered Paper Trading Platform, and Blazze Overseas LLP with real screenshots (`public/projects/`).
4. **How I build:** The 4 solid 3D layers separate as you scroll, detailing the exact skills used in each layer.
5. **Experience:** Internships, freelance client work, hackathons, and education.
6. **More projects:** Filterable list (`All`, `Full-Stack`, `AI & ML`, `Mobile & Volunteer`).
7. **About:** Portrait (`public/images/portrait-cutout.png`), bio, and certifications.
8. **Contact:** Validated Resend form, WhatsApp, email, LinkedIn, GitHub, and resume — with the 3D layers re-joining at the end.

---

## Running Locally

```bash
npm install
npm run dev
```

Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in `.env.local` for `/api/contact` and canonical SEO metadata.
