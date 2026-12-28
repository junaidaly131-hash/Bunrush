"use client";

import { deliveryFee, money, type Bag, type Product } from "@/data/menu";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";

interface BagPanelProps {
  items: Product[];
  bag: Bag;
  subtotal: number;
  area: string;
  onUpdateBag: (bag: Bag) => void;
  onCheckout: () => void;
  onClose: () => void;
  onBrowseMenu: () => void;
}

export function BagPanel({
  items,
  bag,
  subtotal,
  area,
  onUpdateBag,
  onCheckout,
  onClose,
  onBrowseMenu,
}: BagPanelProps) {
  if (!items.length) {
    return (
      <div className="m-auto text-center">
        <Icons.ShoppingBag className="mx-auto mb-5" size={56} />
        <h3 className="mb-6 text-xl font-bold">Your bag is empty</h3>
        <Button onClick={onBrowseMenu}>Explore menu</Button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={onCheckout}
        className="mb-3 flex items-center gap-2 py-2 text-left font-bold"
      >
        <Icons.MapPin size={18} />
        {area ? `${area}, Lahore` : "Lahore"}
        <span className="ml-auto text-sm underline">Delivery details</span>
      </button>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {items.map((p) => (
          <div
            className="flex items-center gap-4 border-t border-black/20 py-5"
            key={p.id}
          >
            <img
              className="size-[22%] max-h-22 object-contain"
              alt=""
              src={`/${p.id.split("-")[0]}.webp`}
            />
            <div className="flex-1">
              <div className="mb-2 flex justify-between gap-2 font-bold">
                <span>{p.name}</span>
                <span className="whitespace-nowrap">
                  {money(bag[p.id] * p.price)}
                </span>
              </div>
              {p.id.endsWith("meal") && (
                <p className="mb-2 text-sm">{p.desc}</p>
              )}
              <Counter
                min={0}
                label={p.name}
                value={bag[p.id]}
                set={(v) => onUpdateBag({ ...bag, [p.id]: v })}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-black/15 pt-5">
        <div className="flex justify-between">
          Subtotal<span>{money(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          Delivery<span>{money(deliveryFee)}</span>
        </div>
        <div className="flex justify-between pb-3 text-xl font-bold">
          Total<span>{money(subtotal + deliveryFee)}</span>
        </div>
        <Button size="lg" className="w-full" onClick={onCheckout}>
          Checkout
        </Button>
        <Button variant="ghost" className="w-full" onClick={onClose}>
          Keep browsing
        </Button>
      </div>
    </>
  );
}
