"use client";

import { areas } from "@/data/menu";
import { Icons } from "@/components/icons";

interface AreaPanelProps {
  area: string;
  onSelect: (area: string) => void;
}

export function AreaPanel({ area, onSelect }: AreaPanelProps) {
  return (
    <>
      <p className="mb-4">Select a neighbourhood in Lahore.</p>
      {areas.map((name) => (
        <button
          type="button"
          key={name}
          className="flex items-center gap-3 border-b border-black/15 py-4 text-left font-bold"
          onClick={() => onSelect(name)}
        >
          <Icons.MapPin size={18} />
          {name}
          {area === name && <Icons.Check className="ml-auto" />}
        </button>
      ))}
    </>
  );
}
