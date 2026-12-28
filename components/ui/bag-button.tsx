"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { cn } from "@/lib/utils";

export function BagButton({
  count,
  onClick,
  className,
}: {
  count: number;
  onClick: () => void;
  className?: string;
}) {
  return (
    <Button
      className={cn("bag-btn", className)}
      onClick={onClick}
      aria-label={`Open bag, ${count} items`}
    >
      <Icons.ShoppingBag size={18} />
      <span>Bag</span>
      <motion.span
        key={count}
        initial={{ scale: 0.75 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 24 }}
        className="count"
      >
        {count}
      </motion.span>
    </Button>
  );
}
