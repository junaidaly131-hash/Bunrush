"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { brandInfo, navLinks } from "@/config/navigation";
import { Icons } from "@/components/icons";
import { BrandLogo } from "@/components/ui/brand-logo";
import { BagButton } from "@/components/ui/bag-button";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

interface HeaderProps {
  area: string;
  bagCount: number;
  onOpenArea: () => void;
  onOpenBag: () => void;
  onOpenMenu: () => void;
}

export function Header({
  area,
  bagCount,
  onOpenArea,
  onOpenBag,
  onOpenMenu,
}: HeaderProps) {
  const { activeId, scrolled } = useActiveSection();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const highlightedId = hoveredId ?? activeId;

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-40 transition-all duration-300",
        scrolled ? "py-2.5 sm:py-3" : "py-3 sm:py-4",
      )}
    >
      <div
        className={cn(
          "site-header-inner wrap flex items-center justify-between gap-3 transition-all duration-300",
          scrolled
            ? "rounded-full border border-ink/12 bg-paper/85 px-4 py-2 shadow-[0_12px_36px_-10px_rgba(22,20,14,0.2)] backdrop-blur-md sm:px-6 sm:py-2.5"
            : "border border-transparent bg-transparent px-1 py-1",
        )}
      >
        <BrandLogo className={cn(scrolled && "brand-compact")} />

        <nav
          aria-label="Primary"
          className="header-nav hidden items-center gap-1 lg:flex"
          onMouseLeave={() => setHoveredId(null)}
        >
          {navLinks.map((link) => {
            const isHighlighted = highlightedId === link.id;
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onMouseEnter={() => setHoveredId(link.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-[0.95rem] font-bold transition-colors",
                  isHighlighted ? "text-ink" : "text-ink/75 hover:text-ink",
                )}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="header-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 420,
                      damping: 32,
                    }}
                    className={cn(
                      "absolute inset-0 -z-10 rounded-full",
                      scrolled
                        ? "bg-sun/80 shadow-[inset_0_0_0_1px_rgba(22,20,14,0.08)]"
                        : "bg-paper/55 backdrop-blur-xs",
                    )}
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="actions flex items-center">
          <button
            type="button"
            onClick={onOpenArea}
            className={cn(
              "location flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold transition-colors sm:text-[0.95rem]",
              scrolled
                ? "bg-ink/5 hover:bg-ink/10"
                : "bg-paper/35 hover:bg-paper/60",
            )}
            aria-label={`Choose delivery area, ${area || brandInfo.city}`}
          >
            <Icons.MapPin size={17} />
            <span>{area || brandInfo.city}</span>
            <Icons.ChevronDown size={15} />
          </button>

          <BagButton count={bagCount} onClick={onOpenBag} />

          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            onClick={onOpenMenu}
            aria-label="Open navigation"
          >
            <Icons.Menu />
          </Button>
        </div>
      </div>
    </header>
  );
}
