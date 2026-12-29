import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AnimationProvider from "@/components/ui/AnimationProvider";
import { siteConfig } from "@/data/site";

const instrumentSans = Instrument_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Final-year B.Tech Computer Science student (CGPA 8.97) building full-stack products (React, TypeScript, Next.js, Node.js, PostgreSQL) and applied AI systems (Python, FastAPI, LLM APIs).",
  keywords: [
    siteConfig.name,
    "Software Engineer",
    "Full-Stack Developer",
    "Applied AI",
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
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description:
      "Built and Shipped: Full-stack web applications and applied AI systems by Tejas Patel.",
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description:
      "Built and Shipped: Full-stack web applications and applied AI systems by Tejas Patel.",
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
      className={`${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground selection:bg-accent selection:text-accent-foreground font-sans overflow-x-clip">
        <AnimationProvider>{children}</AnimationProvider>
      </body>
    </html>
  );
}
