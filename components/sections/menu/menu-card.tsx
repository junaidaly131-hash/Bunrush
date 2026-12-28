"use client";

import { motion } from "framer-motion";
import { money, type Product } from "@/data/menu";
import { typography } from "@/config/typography";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { ItemImage } from "@/components/ui/item-image";
import { Reveal } from "@/components/ui/reveal";

interface MenuCardProps {
  product: Product;
  delay: number;
  onAdd: (product: Product) => void;
}

export function MenuCard({ product, delay, onAdd }: MenuCardProps) {
  return (
    <Reveal delay={delay} className="flex flex-col">
      <motion.article layout="position" className="flex grow flex-col">
        <div className={`card-image ${product.id}`}>
          <ItemImage id={product.id} />
        </div>
        <div className="mt-5 flex items-center justify-between gap-2">
          <h3 className={typography.cardTitle}>{product.name}</h3>
          <strong className={typography.price}>{money(product.price)}</strong>
        </div>
        <p className="mt-2 mb-4 max-w-[42ch] grow">{product.desc}</p>
        <Button
          variant="outline"
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to bag`}
        >
          <Icons.Plus size={19} />
          Add to bag
        </Button>
      </motion.article>
    </Reveal>
  );
}
