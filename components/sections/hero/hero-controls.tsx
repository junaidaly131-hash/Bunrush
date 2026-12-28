"use client";

import { burgers, type Product } from "@/data/menu";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { ItemImage } from "@/components/ui/item-image";

interface HeroControlsProps {
  current: number;
  product: Product;
  qty: number;
  setQty: (v: number) => void;
  step: number;
  playing: boolean;
  onTogglePlay: () => void;
  onAdvance: () => void;
  onSlide: (index: number) => void;
  onAdd: (product: Product, count: number) => void;
}

export function HeroControls({
  current,
  product,
  qty,
  setQty,
  step,
  playing,
  onTogglePlay,
  onAdvance,
  onSlide,
  onAdd,
}: HeroControlsProps) {
  const playLabel = playing
    ? "Pause story"
    : step === 3
      ? "Replay story"
      : "Play story";

  return (
    <div className="controls wrap">
      <div className="playback">
        <button
          type="button"
          className="play-story"
          onClick={onTogglePlay}
          aria-label={playLabel}
          title={playLabel}
        >
          {playing ? (
            <Icons.Pause size={17} fill="currentColor" />
          ) : step === 3 ? (
            <Icons.RotateCcw size={18} />
          ) : (
            <Icons.Play size={16} fill="currentColor" />
          )}
        </button>
        <button
          type="button"
          onClick={onAdvance}
          className="scroll flex items-center gap-2"
        >
          <Icons.Mouse size={20} strokeWidth={1.7} />
          <span className="motion-label">
            {step === 3
              ? "Explore menu"
              : playing
                ? "Next step"
                : "Scroll to build"}
          </span>
          <span className="static-label">Explore menu</span>
        </button>
      </div>

      <div
        className="picker flex items-center"
        role="group"
        aria-label="Choose featured burger"
      >
        <Button
          variant="outline"
          size="icon"
          aria-label="Previous burger"
          onClick={() => onSlide(current - 1)}
        >
          <Icons.ChevronLeft />
        </Button>
        {burgers.map((b, i) => (
          <button
            type="button"
            key={b.id}
            aria-pressed={current === i}
            aria-label={`Show ${b.name}`}
            onClick={() => onSlide(i)}
            className="thumb"
          >
            <ItemImage id={b.id} />
          </button>
        ))}
        <Button
          variant="outline"
          size="icon"
          aria-label="Next burger"
          onClick={() => onSlide(current + 1)}
        >
          <Icons.ChevronRight />
        </Button>
      </div>

      <div className="buy flex items-center gap-4">
        <Counter value={qty} label={product.name} set={setQty} />
        <Button size="lg" onClick={() => onAdd(product, qty)}>
          <Icons.ShoppingBag size={20} />
          Add to bag
        </Button>
      </div>
    </div>
  );
}
