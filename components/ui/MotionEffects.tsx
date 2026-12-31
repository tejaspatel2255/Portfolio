"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

    const ctx = gsap.context(() => {
      // 1. Headings wipe into view (clip-path, once)
      const headings = gsap.utils.toArray<HTMLElement>("[data-heading-wipe]");
      headings.forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.55,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // 2. Blocks fade up in a short stagger (once)
      const groups = gsap.utils.toArray<HTMLElement>("[data-stagger-group]");
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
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

      // 3. Featured project screenshots: tilted in 3D on desktop, flat Y-reveal on phones
      const isPhone = window.matchMedia("(max-width: 767px)").matches;
      const frames = gsap.utils.toArray<HTMLElement>("[data-project-frame]");
      frames.forEach((el) => {
        const dir = el.dataset.tiltDir === "right" ? 6 : -6;
        const fromVars = isPhone ? { y: 14 } : { rotateX: 8, rotateY: dir, y: 20 };
        gsap.fromTo(
          el,
          fromVars,
          {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: isPhone ? 0.35 : 0.55,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 4. Proof numbers count up once (screen readers get final text via sr-only)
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

      // 5. Line draws down the Experience timeline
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

    return () => ctx.revert();
  }, []);

  return null;
}
