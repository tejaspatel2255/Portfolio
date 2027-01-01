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

        // 2. Blocks fade up in a short stagger (once)
        const groups = gsap.utils.toArray<HTMLElement>("[data-stagger-group]");
        groups.forEach((group) => {
          if (isAlreadyPastThreshold(group, 0.88)) return;
          const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
          if (items.length === 0) return;

          gsap.fromTo(
            items,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: DURATION.reveal,
              stagger: isPhone ? STAGGER.tight : STAGGER.normal,
              ease: EASE.enter,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: group,
                start: "top 88%",
                once: true,
              },
            }
          );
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

        // 4. Project facts appear one by one
        const factLists = gsap.utils.toArray<HTMLElement>("[data-fact-list]");
        factLists.forEach((list) => {
          if (isAlreadyPastThreshold(list, 0.88)) return;
          const facts = list.querySelectorAll<HTMLElement>("[data-fact-item]");
          if (facts.length === 0) return;
          gsap.fromTo(
            facts,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: DURATION.reveal,
              stagger: isPhone ? 0.08 : STAGGER.sequential,
              ease: EASE.enter,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: list,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // 4b. Project technologies appear with subtle stagger
        const techLists = gsap.utils.toArray<HTMLElement>("[data-tech-list]");
        techLists.forEach((list) => {
          if (isAlreadyPastThreshold(list, 0.88)) return;
          const tags = list.querySelectorAll<HTMLElement>("[data-tech-item]");
          if (tags.length === 0) return;
          gsap.fromTo(
            tags,
            { y: 6, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              stagger: isPhone ? 0.025 : 0.04,
              ease: EASE.enter,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: list,
                start: "top 88%",
                once: true,
              },
            }
          );
        });

        // 5. Proof numbers count up once without restarting unnecessarily (screen readers get final text via sr-only)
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

        // 6. How I build skill pills staggered reveal per layer
        const skillLists = gsap.utils.toArray<HTMLElement>("[data-skill-list]");
        skillLists.forEach((list) => {
          if (isAlreadyPastThreshold(list, 0.9)) return;
          const items = list.querySelectorAll<HTMLElement>("[data-skill-item]");
          if (items.length === 0) return;
          gsap.fromTo(
            items,
            { y: 8, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.34,
              stagger: isPhone ? 0.02 : 0.03,
              ease: EASE.enter,
              immediateRender: false,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: list,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        // 7. Experience timeline line draw + sequential per-entry milestone reveal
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

        // 8. About portrait reveal + certification cards staggered reveal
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

        const certList = document.querySelector<HTMLElement>("[data-cert-list]");
        if (certList && !isAlreadyPastThreshold(certList, 0.9)) {
          const certs = certList.querySelectorAll<HTMLElement>("[data-cert-item]");
          if (certs.length > 0) {
            gsap.fromTo(
              certs,
              { y: 10, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.38,
                stagger: isPhone ? 0.04 : 0.06,
                ease: EASE.enter,
                immediateRender: false,
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: certList,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          }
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
