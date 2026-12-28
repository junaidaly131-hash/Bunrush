"use client";

import { navLinks } from "@/config/navigation";

export function NavPanel({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <>
      {navLinks.map((link) => (
        <button
          type="button"
          key={link.id}
          onClick={() => onNavigate(link.id)}
          className="border-b border-black/20 py-4 text-left text-2xl font-bold transition-colors hover:text-ink/70"
        >
          {link.label}
        </button>
      ))}
    </>
  );
}
