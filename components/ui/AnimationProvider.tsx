"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import type Lenis from "lenis";
import { loadGsapWithScrollTrigger, prefersReducedMotion } from "@/lib/motion";
import {
  contactProgressRef,
  flowProgressRef,
  layersProgressRef,
  scrollProgressRef,
  setActiveLayer,
} from "@/lib/scrollProgress";

let currentLenis: Lenis | null = null;
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return currentLenis;
}

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => {
  const ctx = useContext(LenisContext);
  const store = useSyncExternalStore(subscribe, getSnapshot, () => null);
  return ctx ?? store;
};

export default function AnimationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenis = useSyncExternalStore(subscribe, getSnapshot, () => null);

  useEffect(() => {
    let cancelled = false;
    let cleanupFn: (() => void) | null = null;

    const reduced = prefersReducedMotion();
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const layerRows = document.querySelectorAll<HTMLElement>("[data-arch-layer]");

    // On mobile/tablet or reduced motion, track active row cleanly with IntersectionObserver (no GSAP/Lenis boot cost)
    if (!isDesktop || reduced) {
      if (layerRows.length === 0 || typeof IntersectionObserver === "undefined") {
        return;
      }
      const visibleIndices = new Set<number>();
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const idx = Number((entry.target as HTMLElement).dataset.archLayer);
            if (Number.isNaN(idx)) continue;
            if (entry.isIntersecting) {
              visibleIndices.add(idx);
            } else {
              visibleIndices.delete(idx);
            }
          }
          if (visibleIndices.size === 0) {
            setActiveLayer(-1);
          } else {
            setActiveLayer(Math.min(...visibleIndices));
          }
        },
        { rootMargin: "-42% 0px -42% 0px" }
      );
      layerRows.forEach((row) => io.observe(row));
      return () => {
        io.disconnect();
        setActiveLayer(-1);
      };
    }

    const initDesktop = async () => {
      const [{ gsap, ScrollTrigger }, { default: LenisCtor }] = await Promise.all([
        loadGsapWithScrollTrigger(),
        import("lenis"),
      ]);
      if (cancelled) return;

      const triggers: ScrollTrigger[] = [];

      layerRows.forEach((row, index) => {
        const idx = Number(row.dataset.archLayer);
        if (Number.isNaN(idx)) return;
        triggers.push(
          ScrollTrigger.create({
            trigger: row,
            start: "top 58%",
            end: "bottom 42%",
            onEnter: () => setActiveLayer(idx),
            onEnterBack: () => setActiveLayer(idx),
            onLeaveBack: index === 0 ? () => setActiveLayer(-1) : undefined,
            onLeave:
              index === layerRows.length - 1 ? () => setActiveLayer(-1) : undefined,
          })
        );
      });

      triggers.push(
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        })
      );

      const buildEl = document.getElementById("how-i-build");
      if (buildEl) {
        triggers.push(
          ScrollTrigger.create({
            trigger: buildEl,
            start: "top 82%",
            end: "bottom 25%",
            scrub: true,
            onUpdate: (self) => {
              layersProgressRef.current = self.progress;
            },
            onLeave: () => setActiveLayer(-1),
            onLeaveBack: () => setActiveLayer(-1),
          })
        );
      }

      if (layerRows.length > 0) {
        triggers.push(
          ScrollTrigger.create({
            trigger: layerRows[0],
            start: "center 55%",
            endTrigger: layerRows[layerRows.length - 1],
            end: "center 45%",
            scrub: true,
            onUpdate: (self) => {
              flowProgressRef.current = self.progress;
            },
          })
        );
      }

      const contactEl = document.getElementById("contact");
      if (contactEl) {
        triggers.push(
          ScrollTrigger.create({
            trigger: contactEl,
            start: "top 95%",
            end: "top 28%",
            scrub: true,
            onUpdate: (self) => {
              contactProgressRef.current = self.progress;
            },
          })
        );
      }

      const instance = new LenisCtor({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });

      currentLenis = instance;
      listeners.forEach((cb) => cb());

      instance.on("scroll", ScrollTrigger.update);

      const updateLenis = (time: number) => {
        instance.raf(time * 1000);
      };

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      cleanupFn = () => {
        triggers.forEach((t) => t.kill());
        gsap.ticker.remove(updateLenis);
        instance.destroy();
        currentLenis = null;
        listeners.forEach((cb) => cb());
        setActiveLayer(-1);
      };
    };

    const timerId = window.setTimeout(() => void initDesktop(), 80);

    return () => {
      cancelled = true;
      clearTimeout(timerId);
      cleanupFn?.();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
