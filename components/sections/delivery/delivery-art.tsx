"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { colors } from "@/config/theme";

export function DeliveryArt() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const ride = useTransform(scrollYProgress, [0, 0.5, 1], [-112, 0, 98]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className="delivery-art" aria-hidden="true">
      <svg
        viewBox="0 0 580 390"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <circle cx="292" cy="199" r="171" fill={colors.sun} stroke="none" />
        <g strokeWidth="4">
          <path
            d="M34 167h99m-80-15q7-22 24-13 15-41 44-4 27-5 29 17zM410 84h88m-71-14q3-17 23-13 11-32 37-9 21-2 26 22z"
            fill={colors.paper}
          />
          <path d="M35 327h511m-475 19h112m77 0h240m-335 18h171" />
        </g>
        <motion.g style={{ x: reduce ? 0 : ride }}>
          {[176, 400].map((x) => (
            <g key={x} transform={`translate(${x} 283)`}>
              <circle r="44" fill={colors.ink} />
              <circle r="29" fill={colors.paper} />
              <motion.g
                style={{
                  rotate: reduce ? 0 : spin,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }}
              >
                <path d="M-17 0h34M0-17v34" strokeWidth="5" />
              </motion.g>
            </g>
          ))}
          <path d="M400 280l-52-153h-39" strokeWidth="13" />
          <path
            d="M332 162q27 94-39 107h-36l-13-65h-73q-67 0-73 76h198q55 0 80-69l-28-62z"
            fill={colors.tomatoAlt}
          />
          <path
            d="M117 264q12-42 63-42h37q20 2 24 42z"
            fill={colors.paper}
          />
          <path d="M145 239h47m-54 12h44" strokeWidth="4" />
          <rect
            x="125"
            y="183"
            width="135"
            height="23"
            rx="11"
            fill={colors.ink}
          />
          <path d="M347 133l-16-43h-21" />
          <ellipse cx="304" cy="89" rx="17" ry="12" fill={colors.paper} />
          <path
            d="M345 125q3-20 33-22v42q-31-1-33-20z"
            fill={colors.tomatoAlt}
          />
          <path
            d="M378 103q24 19 0 42zM360 241q43-43 91 9z"
            fill={colors.paper}
          />
          <g transform="rotate(-5 186 125)">
            <rect
              x="109"
              y="74"
              width="135"
              height="104"
              rx="14"
              fill={colors.paper}
            />
            <rect
              x="102"
              y="61"
              width="148"
              height="26"
              rx="10"
              fill={colors.tomatoAlt}
            />
            <image href="/bun.svg" x="143" y="98" width="66" height="65" />
          </g>
          <path
            d="M57 99h29m-62 26h60m-25 25h25m326-28h25m-29-18 17-11m-17 45 18 10"
            strokeWidth="5"
          />
        </motion.g>
      </svg>
    </div>
  );
}
