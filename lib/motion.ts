import type gsapType from "gsap";
import type { ScrollTrigger as ScrollTriggerType } from "gsap/ScrollTrigger";

export const DURATION = {
  fast: 0.2,
  reveal: 0.5,
  revealSlow: 0.62,
  large: 0.8,
} as const;

export const EASE = {
  enter: "power2.out",
  emphasize: "power3.out",
  transition: "power2.inOut",
  scrub: "none",
} as const;

export const STAGGER = {
  tight: 0.05,
  normal: 0.07,
  sequential: 0.14,
} as const;

export const LOOP_MS = {
  layerStep: 1000,
  flowPulse: 950,
} as const;

let gsapPromise: Promise<typeof gsapType> | null = null;
let scrollTriggerPromise: Promise<{
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}> | null = null;
let isScrollTriggerRegistered = false;

/** Lazily loads GSAP once and shares the module promise across components. */
export function loadGsap(): Promise<typeof gsapType> {
  if (!gsapPromise) {
    gsapPromise = import("gsap").then((m) => m.default);
  }
  return gsapPromise;
}

/** Lazily loads GSAP + ScrollTrigger once and registers the plugin cleanly once. */
export function loadGsapWithScrollTrigger(): Promise<{
  gsap: typeof gsapType;
  ScrollTrigger: typeof ScrollTriggerType;
}> {
  if (!scrollTriggerPromise) {
    scrollTriggerPromise = Promise.all([
      loadGsap(),
      import("gsap/ScrollTrigger"),
    ]).then(([gsap, { ScrollTrigger }]) => {
      if (!isScrollTriggerRegistered) {
        gsap.registerPlugin(ScrollTrigger);
        isScrollTriggerRegistered = true;
      }
      return { gsap, ScrollTrigger };
    });
  }
  return scrollTriggerPromise;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Returns true if an element is already at or above the reveal trigger line. */
export function isAlreadyPastThreshold(el: Element, ratio = 0.88): boolean {
  if (typeof window === "undefined") return true;
  return el.getBoundingClientRect().top <= window.innerHeight * ratio;
}
