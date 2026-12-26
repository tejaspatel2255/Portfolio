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
  flagshipProgressRefs,
  requestProgressRef,
  scrollProgressRef,
  stackProgressRef,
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

    const requestEl = document.getElementById("request");
    if (requestEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: requestEl,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            requestProgressRef.current = self.progress;
          },
        })
      );
    }

    const stackEl = document.getElementById("stack");
    if (stackEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: stackEl,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            stackProgressRef.current = self.progress;
          },
        })
      );
    }

    const flagshipEls = document.querySelectorAll<HTMLElement>("[data-flagship-id]");
    flagshipEls.forEach((el) => {
      const id = el.dataset.flagshipId;
      if (!id) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            flagshipProgressRefs[id] = self.progress;
          },
        })
      );
    });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return () => {
        triggers.forEach((t) => t.kill());
      };
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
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
