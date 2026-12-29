"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { scrollProgressRef } from "@/lib/scrollProgress";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#how-i-build", label: "Architecture" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const updateLine = () => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${scrollProgressRef.current})`;
      }
      rafId = requestAnimationFrame(updateLine);
    };

    rafId = requestAnimationFrame(updateLine);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="font-sans text-base font-semibold tracking-tight text-ink-primary hover:text-accent transition-colors whitespace-nowrap"
        >
          {siteConfig.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted hover:text-ink-primary transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-sm bg-accent text-accent-foreground text-sm font-medium hover:bg-[#1E36C7] transition-colors whitespace-nowrap"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-border-subtle rounded-sm text-ink-primary hover:border-accent cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border-subtle bg-background px-4 py-3 flex flex-col gap-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="min-h-[44px] flex items-center text-sm text-ink-primary hover:text-accent transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      {/* Thin scroll progress line */}
      <div
        aria-hidden="true"
        className="w-full h-[2px] bg-transparent overflow-hidden"
      >
        <div
          ref={progressBarRef}
          className="w-full h-full bg-accent origin-left"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
