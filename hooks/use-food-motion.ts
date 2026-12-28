"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useFoodMotion(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const stage = root.current;
      if (!stage) return;
      const picture = stage.querySelector<HTMLElement>(".scene");
      if (!picture) return;

      const x = gsap.quickTo(picture, "rotationY", {
        duration: 0.65,
        ease: "power3.out",
      });
      const y = gsap.quickTo(picture, "rotationX", {
        duration: 0.65,
        ease: "power3.out",
      });

      function tilt(e: PointerEvent) {
        if (e.pointerType !== "mouse" || !stage) return;
        const r = stage.getBoundingClientRect();
        x((e.clientX / r.width - 0.5) * 7);
        y((0.5 - (e.clientY - r.y) / r.height) * 6);
      }
      function reset() {
        x(0);
        y(0);
      }

      stage.addEventListener("pointermove", tilt);
      stage.addEventListener("pointerleave", reset);

      const meal = gsap.timeline({
        defaults: { ease: "power1.out" },
        scrollTrigger: {
          trigger: "#deals",
          start: "top 95%",
          end: "center 50%",
          scrub: 0.45,
        },
      });
      meal
        .from(".meal-fries", { xPercent: 80, yPercent: 58, rotation: 25 }, 0)
        .from(".meal-cola", { xPercent: -80, yPercent: 51, rotation: -20 }, 0)
        .from(".meal-burger", { scale: 0.75, yPercent: 15 }, 0);

      const menuEl = document.getElementById("menu");
      const observer = new ResizeObserver(() => ScrollTrigger.refresh());
      if (menuEl) observer.observe(menuEl);
      document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => {
        observer.disconnect();
        stage.removeEventListener("pointermove", tilt);
        stage.removeEventListener("pointerleave", reset);
      };
    });
    return () => mm.revert();
  }, [root]);
}
