"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useLenis } from "@/components/ui/AnimationProvider";
import { DURATION, prefersReducedMotion } from "@/lib/motion";
import { scrollProgressRef } from "@/lib/scrollProgress";

const NAV_LINKS = [
  { id: "work", href: "#work", label: "Work" },
  { id: "how-i-build", href: "#how-i-build", label: "Architecture" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "about", href: "#about", label: "About" },
  { id: "contact", href: "#contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const lastActiveRef = useRef<string>("");
  const lastScrolledRef = useRef(false);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  const scrollToSectionId = useCallback(
    (targetId: string) => {
      const reduced = prefersReducedMotion();
      let targetY = 0;

      if (targetId && targetId !== "hero") {
        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;
        targetY = Math.max(
          0,
          targetEl.getBoundingClientRect().top + window.scrollY - 64
        );
      }

      if (lenis && !reduced) {
        lenis.scrollTo(targetY, { duration: DURATION.large });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: reduced ? "auto" : "smooth",
        });
      }
    },
    [lenis]
  );

  // Sync top viewport progress bar, scrolled header state, and active section
  useEffect(() => {
    let scheduled = false;

    const syncHeader = () => {
      scheduled = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

      scrollProgressRef.current = progress;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const scrolled = scrollY > 12;
      if (scrolled !== lastScrolledRef.current) {
        lastScrolledRef.current = scrolled;
        setIsScrolled(scrolled);
      }

      const scrollBottom = scrollY + window.innerHeight;
      let next = "";

      if (scrollY >= 80) {
        if (docHeight > window.innerHeight && scrollBottom >= docHeight - 40) {
          next = "contact";
        } else {
          const triggerY = window.innerHeight * 0.4;
          for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
            const el = document.getElementById(NAV_LINKS[i].id);
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerY) {
              next = NAV_LINKS[i].id;
              break;
            }
          }
        }
      }

      if (next !== lastActiveRef.current) {
        lastActiveRef.current = next;
        setActiveSection(next);
      }
    };

    const onScrollOrResize = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(syncHeader);
    };

    syncHeader();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Sync browser Back / Forward navigation (popstate) with smooth or native scroll
  useEffect(() => {
    const onPopState = () => {
      document.body.style.overflow = "";
      setMenuOpen(false);
      const id = window.location.hash.replace(/^#/, "");
      requestAnimationFrame(() => scrollToSectionId(id || "hero"));
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [scrollToSectionId]);

  // Lock background scroll & bind Escape / desktop resize while mobile menu is open
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    const wasLocked = document.body.style.overflow === "hidden";
    document.body.style.overflow = "";
    setMenuOpen(false);

    if (targetId !== "hero" && !document.getElementById(targetId)) {
      return;
    }

    e.preventDefault();
    const targetHash = `#${targetId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }

    if (wasLocked) {
      requestAnimationFrame(() => scrollToSectionId(targetId));
    } else {
      scrollToSectionId(targetId);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border-subtle transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm"
          : "bg-background"
      }`}
    >
      {/* Very thin accent scroll progress indicator at the very top of the viewport */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden pointer-events-none z-10"
      >
        <div
          ref={progressBarRef}
          className="w-full h-full bg-accent origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, "hero")}
          className="font-sans text-base font-semibold tracking-tight text-ink-primary hover:text-accent focus-visible:text-accent transition-[transform,color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none whitespace-nowrap"
        >
          {siteConfig.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`group/nav relative py-1.5 text-sm transition-[transform,color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none ${
                  isActive
                    ? "text-accent font-medium"
                    : "text-ink-muted hover:text-ink-primary focus-visible:text-ink-primary"
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-accent origin-left transition-transform duration-200 motion-reduce:transition-none ${
                    isActive
                      ? "scale-x-100"
                      : "scale-x-0 group-hover/nav:scale-x-100 group-focus-visible/nav:scale-x-100"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-sm bg-accent text-accent-foreground text-sm font-medium hover:bg-[#1E36C7] focus-visible:bg-[#1E36C7] transition-[transform,background-color] duration-200 hover:-translate-y-px focus-visible:-translate-y-px active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none motion-reduce:transform-none whitespace-nowrap"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-focus-visible/btn:translate-x-0.5 group-focus-visible/btn:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-border-subtle rounded-sm text-ink-primary hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent transition-[transform,border-color,color] duration-200 active:scale-[0.97] motion-reduce:transition-none motion-reduce:transform-none cursor-pointer"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Smooth collapsible overlay mobile navigation drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden absolute top-full left-0 right-0 z-30 grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100 border-b border-border-subtle shadow-sm"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="bg-background border-t border-border-subtle px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  tabIndex={menuOpen ? undefined : -1}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleAnchorClick(e, item.id)}
                  className={`min-h-[44px] pl-3 border-l-2 flex items-center text-sm transition-[transform,color,border-color] duration-200 active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none ${
                    isActive
                      ? "border-accent text-accent font-medium"
                      : "border-transparent text-ink-primary hover:text-accent hover:border-border-strong focus-visible:text-accent focus-visible:border-border-strong"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
