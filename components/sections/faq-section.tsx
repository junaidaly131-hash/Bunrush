"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { faqItems } from "@/data/faq";
import { Icons } from "@/components/icons";
import { DisplayHeading, Eyebrow } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="wrap faq" id="faq" aria-labelledby="faq-heading">
      <Reveal>
        <Eyebrow>FAQs</Eyebrow>
        <DisplayHeading id="faq-heading">Got questions?</DisplayHeading>
      </Reveal>
      <div>
        {faqItems.map(({ question, answer }, i) => {
          const expanded = open === i;
          return (
            <Reveal key={question} className="question" delay={i * 0.045}>
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`answer-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                >
                  {question}
                  <motion.span animate={{ rotate: expanded ? 45 : 0 }}>
                    <Icons.Plus />
                  </motion.span>
                </button>
              </h3>
              <motion.div
                id={`answer-${i}`}
                aria-hidden={!expanded}
                initial={false}
                animate={{
                  height: expanded ? "auto" : 0,
                  opacity: expanded ? 1 : 0,
                }}
                transition={{
                  duration: reduce ? 0 : 0.28,
                  ease: [0.2, 0.75, 0.33, 1],
                }}
              >
                <p>{answer}</p>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
