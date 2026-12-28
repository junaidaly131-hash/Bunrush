"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { burgers, money, type Product } from "@/data/menu";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { DisplayHeading, Eyebrow } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

export function DuoSection({
  onAddPair,
}: {
  onAddPair: (first: Product, second: Product) => void;
}) {
  const [choices, setChoices] = useState([0, 1]);
  const reduce = useReducedMotion();
  const items = choices.map((index) => burgers[index]);

  function cycle(slot: number, direction: number) {
    setChoices((prev) =>
      prev.map((value, i) =>
        i === slot
          ? (value + direction + burgers.length) % burgers.length
          : value,
      ),
    );
  }

  return (
    <section id="duo" aria-labelledby="duo-heading">
      <div className="wrap duo-body">
        <Reveal>
          <Eyebrow>Mix &amp; match</Eyebrow>
          <DisplayHeading id="duo-heading">Dinner for two</DisplayHeading>
          <p>Pick a burger each or double up on your favourite.</p>
        </Reveal>

        <div className="duo-choices">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 0.12} className="duo-choice">
              <div className="duo-photo">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={item.id}
                    src={`/${item.id}.webp`}
                    alt=""
                    initial={{
                      y: "-32%",
                      rotate: i ? -14 : 14,
                      opacity: 0,
                      scale: 0.68,
                    }}
                    animate={{ y: 0, rotate: i ? 7 : -7, opacity: 1, scale: 1 }}
                    exit={{
                      y: "22%",
                      opacity: 0,
                      scale: 0.76,
                      transition: { duration: reduce ? 0 : 0.14 },
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", bounce: 0.3, duration: 0.52 }
                    }
                  />
                </AnimatePresence>
              </div>
              <div
                className="duo-switch"
                role="group"
                aria-label={`Burger ${i + 1}`}
              >
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`Previous choice for burger ${i + 1}`}
                  onClick={() => cycle(i, -1)}
                >
                  <Icons.ChevronLeft />
                </Button>
                <div aria-live="polite" aria-atomic="true">
                  <h3>{item.name}</h3>
                  <span>{money(item.price)}</span>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`Next choice for burger ${i + 1}`}
                  onClick={() => cycle(i, 1)}
                >
                  <Icons.ChevronRight />
                </Button>
              </div>
            </Reveal>
          ))}

          <motion.span
            aria-hidden
            className="duo-plus"
            initial={{ rotate: -60, scale: 0.6 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true }}
          >
            <Icons.Plus strokeWidth={3.5} />
          </motion.span>
        </div>

        <Button
          variant="sunshine"
          size="lg"
          onClick={() => onAddPair(items[0], items[1])}
        >
          <Icons.ShoppingBag size={20} />
          Add both · {money(items[0].price + items[1].price)}
        </Button>
      </div>
    </section>
  );
}
