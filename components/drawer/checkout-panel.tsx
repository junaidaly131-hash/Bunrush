"use client";

import { areas, deliveryFee, money } from "@/data/menu";
import { Button } from "@/components/ui/button";

interface CheckoutPanelProps {
  area: string;
  subtotal: number;
  onChangeArea: (area: string) => void;
  onSubmitOrder: () => void;
  onBack: () => void;
}

export function CheckoutPanel({
  area,
  subtotal,
  onChangeArea,
  onSubmitOrder,
  onBack,
}: CheckoutPanelProps) {
  return (
    <form
      className="flex min-h-0 flex-1 flex-col gap-5 overflow-auto py-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmitOrder();
      }}
    >
      <p className="rounded-xl bg-sun/40 p-4">
        Demo checkout. Use a sample address. No payment or delivery will take
        place.
      </p>
      <label>
        Area in Lahore
        <select
          required
          value={area}
          onChange={(e) => onChangeArea(e.target.value)}
        >
          <option value="">Select an area</option>
          {areas.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
      </label>
      <label>
        Street address
        <input
          placeholder="House 12, Street 4"
          required
          minLength={5}
          pattern=".*\S.*"
          maxLength={150}
        />
      </label>
      <div className="mt-auto flex justify-between font-bold">
        Total with delivery<span>{money(subtotal + deliveryFee)}</span>
      </div>
      <Button size="lg">Place demo order</Button>
      <Button type="button" variant="ghost" onClick={onBack}>
        Back to bag
      </Button>
    </form>
  );
}
