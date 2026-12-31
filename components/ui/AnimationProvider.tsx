"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  contactProgressRef,
  flowProgressRef,
  layersProgressRef,
  scrollProgressRef,
  setActiveLayer,
} from "@/lib/scrollProgress";

gsap.registerPlugin(ScrollTrigger);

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
    const triggers: ScrollTrigger[] = [];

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

    const layerRows = document.querySelectorAll<HTMLElement>("[data-arch-layer]");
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

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isPhone = window.matchMedia("(max-width: 767px)").matches;

    if (prefersReducedMotion || isPhone) {
      return () => {
        triggers.forEach((t) => t.kill());
      };
    }

    const instance = new Lenis({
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

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(updateLenis);
      instance.destroy();
      currentLenis = null;
      listeners.forEach((cb) => cb());
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
