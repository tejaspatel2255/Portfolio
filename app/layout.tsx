import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import AnimationProvider from "@/components/ui/AnimationProvider";
import { AudienceProvider } from "@/components/ui/AudienceContext";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { AgentCliModal } from "@/components/ui/AgentCliModal";
import { siteConfig } from "@/data/site";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Final-year B.Tech Computer Science student (CGPA 8.97) building full-stack web applications (React, TypeScript, Next.js, Node.js, PostgreSQL/Supabase) and practical AI systems (Python, FastAPI, LLM APIs).",
  keywords: [
    siteConfig.name,
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Python",
    siteConfig.location,
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.githubUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/favicon.svg", sizes: "180x180", type: "image/svg+xml" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description:
      "Final-year B.Tech Computer Science student (CGPA 8.97) building full-stack web applications and practical AI systems.",
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description:
      "Final-year B.Tech Computer Science student (CGPA 8.97) building full-stack web applications and practical AI systems.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  url: siteConfig.siteUrl,
  sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nadiad",
    addressRegion: "Gujarat",
    addressCountry: "India",
  },
  knowsAbout: [
    "Full-Stack Web Development",
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "Python",
    "PostgreSQL",
    "FastAPI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground selection:bg-accent selection:text-accent-foreground font-mono overflow-x-hidden">
        <AudienceProvider>
          <ScrollProgressBar />
          <AgentCliModal />
          <AnimationProvider>{children}</AnimationProvider>
        </AudienceProvider>
      </body>
    </html>
  );
}
