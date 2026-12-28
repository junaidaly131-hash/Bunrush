"use client";

import { Icons } from "@/components/icons";

export function Counter({
  value,
  set,
  min = 1,
  label,
}: {
  value: number;
  set: (v: number) => void;
  min?: number;
  label: string;
}) {
  return (
    <div className="counter inline-flex items-center justify-between rounded-full border-[1.5px] border-current">
      <button
        type="button"
        aria-label={`Decrease ${label} quantity`}
        disabled={value <= min}
        onClick={() => set(value - 1)}
      >
        {value === 1 && min === 0 ? (
          <Icons.Trash2 size={17} />
        ) : (
          <Icons.Minus size={18} />
        )}
      </button>
      <span
        className="w-6 text-center font-bold tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label={`Increase ${label} quantity`}
        disabled={value >= 99}
        onClick={() => set(value + 1)}
      >
        <Icons.Plus size={18} />
      </button>
    </div>
  );
}
