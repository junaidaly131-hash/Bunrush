"use client";

import { useCallback, useEffect, useState } from "react";
import { areas, inventory, type Bag, type Product } from "@/data/menu";

const STORAGE_KEY = "bunrush";

export function useBag(onOpenBag: () => void) {
  const [bag, setBag] = useState<Bag>({});
  const [area, setArea] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      if (areas.includes(saved.area)) setArea(saved.area);
      const next: Bag = {};
      for (const { id } of inventory) {
        const count = saved.bag?.[id];
        if (Number.isInteger(count) && count > 0 && count <= 99) {
          next[id] = count;
        }
      }
      setBag(next);
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ area, bag }));
    } catch {}
  }, [bag, area, ready]);

  const totalCount = Object.values(bag).reduce((a, b) => a + b, 0);

  const addItem = useCallback(
    (product: Product, count = 1) => {
      setBag((prev) => ({
        ...prev,
        [product.id]: Math.min(99, (prev[product.id] || 0) + count),
      }));
      onOpenBag();
    },
    [onOpenBag],
  );

  const addPair = useCallback(
    (first: Product, second: Product) => {
      setBag((prev) => {
        const next = { ...prev };
        for (const item of [first, second]) {
          next[item.id] = Math.min(99, (next[item.id] || 0) + 1);
        }
        return next;
      });
      onOpenBag();
    },
    [onOpenBag],
  );

  return {
    bag,
    setBag,
    area,
    setArea,
    totalCount,
    addItem,
    addPair,
  };
}
