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
          start: "top 70%",
          end: "bottom 35%",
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
    layerRows.forEach((row) => {
      const idx = Number(row.dataset.archLayer);
      if (Number.isNaN(idx)) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: row,
          start: "top 58%",
          end: "bottom 42%",
          onEnter: () => setActiveLayer(idx),
          onEnterBack: () => setActiveLayer(idx),
        })
      );
    });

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
