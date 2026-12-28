"use client";

import { useState } from "react";
import { menuGroups, menusByGroup, type Product } from "@/data/menu";
import { Button } from "@/components/ui/button";
import { DisplayHeading } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { MenuCard } from "./menu-card";
import { FlavourFinder } from "./flavour-finder";

export function MenuSection({ onAdd }: { onAdd: (product: Product) => void }) {
  const [group, setGroup] = useState(0);

  return (
    <section id="menu" className="wrap menu-section">
      <Reveal className="menu-heading flex flex-wrap items-center justify-between gap-6">
        <DisplayHeading>Our menu</DisplayHeading>
        <div className="filters flex gap-2">
          {menuGroups.map((label, i) => (
            <Button
              key={label}
              variant={i === group ? "default" : "outline"}
              aria-pressed={group === i}
              onClick={() => setGroup(i)}
            >
              {label}
            </Button>
          ))}
        </div>
      </Reveal>

      <div className="menu-grid grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {menusByGroup[group].map((product, i) => (
          <MenuCard
            key={product.id}
            product={product}
            delay={(i % 3) * 0.07}
            onAdd={onAdd}
          />
        ))}
        {group === 0 && (
          <Reveal delay={0.14}>
            <FlavourFinder add={onAdd} />
          </Reveal>
        )}
      </div>
    </section>
  );
}
