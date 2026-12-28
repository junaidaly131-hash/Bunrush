"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { BrandMark } from "@/components/icons";

const STRIP_ITEMS = ["Crispy edges", "Toasted buns", "Melted cheddar"] as const;

export function FlavourStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: strip,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-13%"]);
  const reduce = useReducedMotion();

  return (
    <div ref={strip} className="flavour-strip" aria-hidden="true">
      <motion.div className="display" style={{ x: reduce ? 0 : x }}>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>
            {STRIP_ITEMS.map((text) => (
              <span key={text} className="inline-flex items-center gap-[0.8em] !p-0">
                {text}
                <BrandMark />
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
