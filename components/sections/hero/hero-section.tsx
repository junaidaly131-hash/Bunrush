"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { burgers, type Product } from "@/data/menu";
import { storyText } from "@/data/recipes";
import { heroPalettes } from "@/config/theme";
import { useFoodMotion } from "@/hooks/use-food-motion";
import { useBurgerStory } from "@/hooks/use-burger-story";
import { HeroShowcase } from "./hero-showcase";
import { HeroControls } from "./hero-controls";

interface HeroSectionProps {
  drawerOpen: boolean;
  onAdd: (product: Product, count: number) => void;
}

export function HeroSection({ drawerOpen, onAdd }: HeroSectionProps) {
  const [current, setCurrent] = useState(0);
  const [qty, setQty] = useState(1);
  const heroRef = useRef<HTMLElement>(null);

  const product = burgers[current];
  useFoodMotion(heroRef);

  const { step, advance, playing, togglePlay, stop } = useBurgerStory(
    heroRef,
    current,
  );

  useEffect(() => {
    if (drawerOpen) stop();
  }, [drawerOpen, stop]);

  const copy = storyText(current, step);

  function slide(i: number) {
    setCurrent((i + burgers.length) % burgers.length);
    setQty(1);
  }

  return (
    <div className="story-track" id="home">
      <section
        className="story-stage"
        data-step={step}
        data-recipe={product.id}
        ref={heroRef}
        aria-label="Featured burgers"
        style={{ "--hero": heroPalettes[current] } as CSSProperties}
      >
        <HeroShowcase
          current={current}
          product={product}
          copy={copy}
          onSwipe={slide}
        />
        <HeroControls
          current={current}
          product={product}
          qty={qty}
          setQty={setQty}
          step={step}
          playing={playing}
          onTogglePlay={togglePlay}
          onAdvance={advance}
          onSlide={slide}
          onAdd={onAdd}
        />
        <div className="story-meter" aria-hidden="true" />
      </section>
    </div>
  );
}
