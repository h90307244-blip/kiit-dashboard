"use client";

import type { RefObject } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Reveals elements once as they enter the viewport.
 * Runs only when the visitor has not requested reduced motion.
 */
export function useScrollReveal(
  scope: RefObject<HTMLElement | null>,
  selector = "[data-reveal]",
) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const elements = gsap.utils.toArray<HTMLElement>(selector);

        elements.forEach((element, index) => {
          gsap.from(element, {
            opacity: 0,
            y: 18,
            duration: 0.55,
            delay: Math.min(index * 0.05, 0.2),
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });
      });

      return () => media.revert();
    },
    { scope, dependencies: [selector] },
  );
}
