"use client";

import { useRef } from "react";
import { money, type Product } from "@/data/menu";
import { Icons } from "@/components/icons";
import { DisplayHeading, Eyebrow } from "@/components/ui/typography";
import { ItemImage } from "@/components/ui/item-image";
import { BurgerStack } from "./burger-stack";

interface HeroShowcaseProps {
  current: number;
  product: Product;
  copy: { title: string; desc: string; tag: string };
  onSwipe: (nextIndex: number) => void;
}

const GARNISHES = [
  { className: "garnish garnish-a", id: "pickle" },
  { className: "garnish garnish-b", id: "onion" },
  { className: "garnish garnish-c", id: "leaf" },
  { className: "garnish seeds-a", id: "seeds" },
  { className: "garnish seeds-b", id: "seeds" },
  { className: "garnish seeds-c", id: "seeds" },
  { className: "garnish edge-leaf", id: "leaf" },
] as const;

export function HeroShowcase({
  current,
  product,
  copy,
  onSwipe,
}: HeroShowcaseProps) {
  const finger = useRef<[number, number]>([0, 0]);

  return (
    <div className="showcase">
      <DisplayHeading as="h1" className="hero-title" aria-label={product.name}>
        <span key={product.id} className="switch">
          {product.name}
        </span>
      </DisplayHeading>

      <div className="chapter display" aria-hidden="true">
        {copy.title.split(" ").map((word, i) => (
          <span key={i}>
            <b className="switch" key={word}>
              {word}
            </b>
          </span>
        ))}
      </div>

      <div className="recipe-note" aria-live="polite">
        <div key={copy.tag} className="switch">
          <Eyebrow>
            <Icons.Flame size={18} fill="currentColor" />
            {copy.tag}
          </Eyebrow>
          <p>{copy.desc}</p>
        </div>
      </div>

      <div
        className="visual"
        onTouchStart={(e) => {
          finger.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - finger.current[0];
          if (
            Math.abs(e.changedTouches[0].clientY - finger.current[1]) >
            Math.abs(d)
          ) {
            return;
          }
          if (Math.abs(d) > 55) onSwipe(current - Math.sign(d));
        }}
      >
        <div className="atmosphere" aria-hidden="true">
          {GARNISHES.map((g) => (
            <div key={g.className} className={g.className}>
              <ItemImage id={g.id} />
            </div>
          ))}
        </div>

        <div className="scene">
          <div className="ground" />
          <div className="camera">
            <BurgerStack current={current} />
            <div className="hero-product">
              <div key={product.id} className="floating">
                <img
                  src={`/${product.id}.webp`}
                  alt={`${product.name} burger`}
                  draggable="false"
                  fetchPriority="high"
                />
              </div>
            </div>
          </div>
          <div className="burst" aria-label={money(product.price)}>
            <div>
              Rs.<strong>{product.price}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
