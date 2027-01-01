"use client";

import { useEffect } from "react";
import {
  DURATION,
  EASE,
  STAGGER,
  isAlreadyPastThreshold,
  loadGsapWithScrollTrigger,
  prefersReducedMotion,
} from "@/lib/motion";

export function MotionEffects() {
  useEffect(() => {
    const timelineLine = document.querySelector<HTMLElement>("[data-timeline-line]");

    if (prefersReducedMotion()) {
      if (timelineLine) {
        timelineLine.style.transform = "scaleY(1)";
      }
      return;
    }

    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    let cancelled = false;
    let started = false;
    let hasCountedProof = false;
    let ctxRevert: (() => void) | null = null;
    let timerId = 0;

    const detachTriggers = () => {
      window.removeEventListener("scroll", startOnce);
      window.removeEventListener("touchstart", startOnce);
      window.removeEventListener("wheel", startOnce);
      window.removeEventListener("keydown", startOnce);
    };

    const setup = async () => {
      const { gsap, ScrollTrigger } = await loadGsapWithScrollTrigger();
      if (cancelled) return;

      const staggerChildLists = (
        listSelector: string,
        itemSelector: string,
        opts: { y: number; duration: number; stagger: number; threshold: number }
      ) => {
        const lists = gsap.utils.toArray<HTMLElement>(listSelector);
        const startStr = `top ${Math.round(opts.threshold * 100)}%`;
        lists.forEach((list) => {
          if (isAlreadyPastThreshold(list, opts.threshold)) return;
          const items = list.querySelectorAll<HTMLElement>(itemSelector);
          if (items.length === 0) return;

          gsap.fromTo(
            items,
            { y: opts.y, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: opts.duration,
              stagger: opts.stagger,
              ease: EASE.enter,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: list,
                start: startStr,
                once: true,
              },
            }
          );
        });
      };

      const ctx = gsap.context(() => {
        // 1. Headings wipe into view (skip if already in/above viewport to prevent blink)
        const headings = gsap.utils.toArray<HTMLElement>("[data-heading-wipe]");
        headings.forEach((el) => {
          if (isAlreadyPastThreshold(el, 0.88)) return;
          const fromVars = isPhone
            ? { y: 14, opacity: 0 }
            : { clipPath: "inset(0 100% 0 0)" };
          const toVars = isPhone
            ? { y: 0, opacity: 1, duration: DURATION.reveal, ease: EASE.enter }
            : { clipPath: "inset(0 0% 0 0)", duration: DURATION.reveal, ease: EASE.enter };

          gsap.fromTo(el, fromVars, {
            ...toVars,
            immediateRender: false,
            clearProps: "clipPath,transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // 2. General blocks fade up in a short stagger
        staggerChildLists("[data-stagger-group]", "[data-stagger-item]", {
          y: 16,
          duration: DURATION.reveal,
          stagger: isPhone ? STAGGER.tight : STAGGER.normal,
          threshold: 0.88,
        });

        // 3. Featured project screenshots: subtle desktop swing-to-flat + counter-drift; phone fade & rise
        const frames = gsap.utils.toArray<HTMLElement>("[data-project-frame]");
        frames.forEach((el) => {
          if (isAlreadyPastThreshold(el, 0.86)) return;
          const dir = el.dataset.tiltDir === "right" ? 7 : -7;
          const fromVars = isPhone
            ? { y: 18, opacity: 0 }
            : { rotateX: 6, rotateY: dir, y: 20, opacity: 0 };

          gsap.fromTo(
            el,
            fromVars,
            {
              rotateX: 0,
              rotateY: 0,
              y: 0,
              opacity: 1,
              duration: isPhone ? DURATION.reveal : DURATION.revealSlow,
              ease: isPhone ? EASE.enter : EASE.emphasize,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

        if (!isPhone) {
          const drifts = gsap.utils.toArray<HTMLElement>("[data-project-drift]");
          drifts.forEach((el) => {
            gsap.fromTo(
              el,
              { y: 18 },
              {
                y: -18,
                ease: EASE.scrub,
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          });
        }

        // 4. Staggered facts, project technologies, architecture skill pills, and certifications
        staggerChildLists("[data-fact-list]", "[data-fact-item]", {
          y: 10,
          duration: DURATION.reveal,
          stagger: isPhone ? 0.08 : STAGGER.sequential,
          threshold: 0.88,
        });

        staggerChildLists("[data-tech-list]", "[data-tech-item]", {
          y: 6,
          duration: 0.35,
          stagger: isPhone ? 0.025 : 0.04,
          threshold: 0.88,
        });

        staggerChildLists("[data-skill-list]", "[data-skill-item]", {
          y: 8,
          duration: 0.34,
          stagger: isPhone ? 0.02 : 0.03,
          threshold: 0.9,
        });

        staggerChildLists("[data-cert-list]", "[data-cert-item]", {
          y: 10,
          duration: 0.38,
          stagger: isPhone ? 0.04 : 0.06,
          threshold: 0.9,
        });

        // 5. Proof numbers count up once without restarting (screen readers get final text via sr-only)
        const proofSection = document.getElementById("proof-strip");
        const counters = gsap.utils.toArray<HTMLElement>("[data-count-to]");
        if (proofSection && counters.length > 0 && !isAlreadyPastThreshold(proofSection, 0.2)) {
          ScrollTrigger.create({
            trigger: proofSection,
            start: "top 88%",
            once: true,
            onEnter: () => {
              if (hasCountedProof) return;
              hasCountedProof = true;
              counters.forEach((el) => {
                const target = Number(el.dataset.countTo || "0");
                const decimals = Number(el.dataset.decimals || "0");
                const state = { val: 0 };
                gsap.to(state, {
                  val: target,
                  duration: DURATION.large,
                  ease: EASE.enter,
                  onUpdate: () => {
                    el.textContent =
                      decimals > 0
                        ? state.val.toFixed(decimals)
                        : String(Math.round(state.val));
                  },
                  onComplete: () => {
                    el.textContent =
                      decimals > 0
                        ? target.toFixed(decimals)
                        : String(target);
                  },
                });
              });
            },
          });
        }

        // 6. Experience timeline line draw + sequential per-entry milestone reveal
        const timelineWrap = document.querySelector<HTMLElement>("[data-timeline-wrap]");
        if (timelineWrap && timelineLine) {
          gsap.fromTo(
            timelineLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: EASE.scrub,
              scrollTrigger: {
                trigger: timelineWrap,
                start: "top 75%",
                end: "bottom 70%",
                scrub: true,
              },
            }
          );
        }

        const timelineEntries = gsap.utils.toArray<HTMLElement>("[data-timeline-entry]");
        timelineEntries.forEach((entry) => {
          if (isAlreadyPastThreshold(entry, 0.9)) return;
          gsap.fromTo(
            entry,
            isPhone ? { y: 14, opacity: 0 } : { x: -10, y: 10, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: DURATION.reveal,
              ease: EASE.enter,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: entry,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        // 7. About portrait reveal
        const portraitEl = document.querySelector<HTMLElement>("[data-portrait-reveal]");
        if (portraitEl && !isAlreadyPastThreshold(portraitEl, 0.88)) {
          gsap.fromTo(
            portraitEl,
            isPhone ? { y: 14, opacity: 0 } : { y: 18, scale: 0.97, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: isPhone ? DURATION.reveal : DURATION.revealSlow,
              ease: isPhone ? EASE.enter : EASE.emphasize,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: portraitEl,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      ctxRevert = () => ctx.revert();

      if (typeof document.fonts?.ready?.then === "function") {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }
    };

    function startOnce() {
      if (started || cancelled) return;
      started = true;
      detachTriggers();
      if (timerId) {
        clearTimeout(timerId);
        timerId = 0;
      }
      void setup();
    }

    if (isPhone) {
      window.addEventListener("scroll", startOnce, { passive: true, once: true });
      window.addEventListener("touchstart", startOnce, { passive: true, once: true });
      window.addEventListener("wheel", startOnce, { passive: true, once: true });
      window.addEventListener("keydown", startOnce, { passive: true, once: true });
      timerId = window.setTimeout(startOnce, 4500);
    } else {
      timerId = window.setTimeout(startOnce, 80);
    }

    return () => {
      cancelled = true;
      detachTriggers();
      if (timerId) clearTimeout(timerId);
      ctxRevert?.();
    };
  }, []);

  return null;
}
