"use client";

import { useEffect } from "react";

export function MotionEffects() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const timelineLine = document.querySelector<HTMLElement>("[data-timeline-line]");

    if (prefersReducedMotion) {
      if (timelineLine) {
        timelineLine.style.transform = "scaleY(1)";
      }
      return;
    }

    const isPhone = window.matchMedia("(max-width: 767px)").matches;
    let cancelled = false;
    let started = false;
    let ctxRevert: (() => void) | null = null;
    let timerId = 0;

    const detachTriggers = () => {
      window.removeEventListener("scroll", startOnce);
      window.removeEventListener("touchstart", startOnce);
      window.removeEventListener("wheel", startOnce);
      window.removeEventListener("keydown", startOnce);
    };

    const setup = async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // 1. Headings wipe into view (clip-path on desktop, fade/rise on phones)
        const headings = gsap.utils.toArray<HTMLElement>("[data-heading-wipe]");
        headings.forEach((el) => {
          const fromVars = isPhone
            ? { y: 14, opacity: 0 }
            : { clipPath: "inset(0 100% 0 0)" };
          const toVars = isPhone
            ? { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" }
            : { clipPath: "inset(0 0% 0 0)", duration: 0.55, ease: "power2.out" };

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
          const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
          if (items.length === 0) return;

          gsap.fromTo(
            items,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: isPhone ? 0.05 : 0.07,
              ease: "power2.out",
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

        // 3. Featured project screenshots: desktop 3D swing-to-flat + counter-drift; phone simple fade & rise
        const frames = gsap.utils.toArray<HTMLElement>("[data-project-frame]");
        frames.forEach((el) => {
          const dir = el.dataset.tiltDir === "right" ? 10 : -10;
          const fromVars = isPhone
            ? { y: 18, opacity: 0 }
            : { rotateX: 10, rotateY: dir, y: 26, opacity: 0 };

          gsap.fromTo(
            el,
            fromVars,
            {
              rotateX: 0,
              rotateY: 0,
              y: 0,
              opacity: 1,
              duration: isPhone ? 0.4 : 0.65,
              ease: isPhone ? "power2.out" : "power3.out",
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
                ease: "none",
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
          const facts = list.querySelectorAll<HTMLElement>("[data-fact-item]");
          if (facts.length === 0) return;
          gsap.fromTo(
            facts,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              stagger: isPhone ? 0.08 : 0.14,
              ease: "power2.out",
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

        // 5. Proof numbers count up once (screen readers get final text via sr-only)
        const proofSection = document.getElementById("proof-strip");
        const counters = gsap.utils.toArray<HTMLElement>("[data-count-to]");
        if (proofSection && counters.length > 0) {
          ScrollTrigger.create({
            trigger: proofSection,
            start: "top 88%",
            once: true,
            onEnter: () => {
              counters.forEach((el) => {
                const target = Number(el.dataset.countTo || "0");
                const decimals = Number(el.dataset.decimals || "0");
                const state = { val: 0 };
                gsap.to(state, {
                  val: target,
                  duration: 0.9,
                  ease: "power2.out",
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

        // 6. Line draws down the Experience timeline
        const timelineWrap = document.querySelector<HTMLElement>("[data-timeline-wrap]");
        if (timelineWrap && timelineLine) {
          gsap.fromTo(
            timelineLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timelineWrap,
                start: "top 75%",
                end: "bottom 70%",
                scrub: true,
              },
            }
          );
        }
      });

      ctxRevert = () => ctx.revert();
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
      // On phones, defer GSAP ScrollTrigger until first user interaction or after initial load settles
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
