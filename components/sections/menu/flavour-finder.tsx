"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { burgers, cravingOptions, money, type Product } from "@/data/menu";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { DisplayHeading, Eyebrow } from "@/components/ui/typography";
import { ItemImage } from "@/components/ui/item-image";

export function FlavourFinder({ add }: { add: (item: Product) => void }) {
  const [pick, setPick] = useState<number | null>(null);
  const item = pick === null ? null : burgers[pick];

  return (
    <div className="finder">
      <Eyebrow>Flavour finder</Eyebrow>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pick ?? "question"}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {item ? (
            <>
              <ItemImage id={item.id} />
              <DisplayHeading as="h3" aria-live="polite">
                {item.name}
              </DisplayHeading>
              <Button onClick={() => add(item)}>
                Add · {money(item.price)}
              </Button>
              <button
                type="button"
                className="mx-auto mt-3 block font-bold underline"
                onClick={() => setPick(null)}
              >
                Pick again
              </button>
            </>
          ) : (
            <>
              <DisplayHeading as="h3">What are you craving?</DisplayHeading>
              {cravingOptions.map((label, i) => (
                <Button
                  key={label}
                  variant="outline"
                  onClick={() => setPick(i)}
                >
                  {label}
                  <Icons.ArrowRight size={18} />
                </Button>
              ))}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
