"use client";

import { useState } from "react";
import {
  burgers,
  meals,
  mealSavings,
  mealUpgradePrice,
  money,
  type Product,
} from "@/data/menu";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { DisplayHeading, Eyebrow } from "@/components/ui/typography";
import { ItemImage } from "@/components/ui/item-image";
import { Reveal } from "@/components/ui/reveal";

export function DealsSection({ onAdd }: { onAdd: (product: Product) => void }) {
  const [meal, setMeal] = useState(0);

  return (
    <section id="deals">
      <div className="wrap deal-section">
        <div className="combo">
          <div className="meal-fries">
            <ItemImage id="fries" />
          </div>
          <div className="meal-cola">
            <ItemImage id="cola" />
          </div>
          <div className="meal-burger">
            <ItemImage key={meal} id={burgers[meal].id} />
          </div>
        </div>

        <Reveal className="deal-text">
          <Eyebrow>Save {money(mealSavings)}</Eyebrow>
          <DisplayHeading>Make it a meal</DisplayHeading>
          <p>
            Pick a burger. Get golden fries and an iced cola with it for{" "}
            {money(mealUpgradePrice)} extra.
          </p>
          <div className="relative mt-5">
            <select
              aria-label="Choose a burger for your meal"
              value={meal}
              onChange={(e) => setMeal(+e.target.value)}
            >
              {burgers.map((b, i) => (
                <option key={b.id} value={i}>
                  {b.name}
                </option>
              ))}
            </select>
            <Icons.ChevronDown
              className="pointer-events-none absolute top-4 right-5"
              size={20}
            />
          </div>
          <Button
            size="lg"
            className="mt-3 w-full"
            onClick={() => onAdd(meals[meal])}
          >
            <Icons.ShoppingBag size={19} />
            Add meal · {money(meals[meal].price)}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
