import { Check, MapPin, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  areas,
  Bag,
  inventory,
  money,
  deliveryFee as delivery,
} from "@/lib/menu";
import { useState } from "react";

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
        aria-label={"Decrease " + label + " quantity"}
        disabled={value <= min}
        onClick={() => set(value - 1)}
      >
        {value === 1 && min === 0 ? <Trash2 size={17} /> : <Minus size={18} />}
      </button>
      <span
        className="w-6 text-center font-bold tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        aria-label={"Increase " + label + " quantity"}
        disabled={value >= 99}
        onClick={() => set(value + 1)}
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
export type Panel = "bag" | "area" | "checkout" | "success" | "links" | "";
type Props = {
  panel: Panel;
  show: (v: Panel) => void;
  bag: Bag;
  update: (v: Bag) => void;
  area: string;
  setArea: (v: string) => void;
  links: string[];
};
export default function Drawer({
  panel,
  show,
  bag,
  update,
  area,
  setArea,
  links,
}: Props) {
  const [receipt, setReceipt] = useState("");
  const items = inventory.filter((p) => bag[p.id] > 0);
  const subtotal = items.reduce((a, p) => a + bag[p.id] * p.price, 0);
  const titles = {
    bag: "Your bag",
    area: "Delivery area",
    checkout: "Checkout",
    success: "Order preview",
    links: "Bunrush",
    "": "",
  };
  const go = (target: string) => {
    show("");
    setTimeout(() => {
      document.getElementById(target)?.scrollIntoView();
    }, 110);
  };
  return (
    <Sheet
      open={!!panel}
      onOpenChange={(v) => {
        if (!v) show("");
      }}
    >
      <SheetContent
        className={
          panel === "links" || panel === "area" ? "overflow-y-auto" : undefined
        }
      >
        <SheetTitle className="display mb-2 text-4xl">
          {titles[panel]}
        </SheetTitle>
        <SheetDescription className="sr-only">
          Bunrush demo ordering and navigation
        </SheetDescription>
        {panel === "links" &&
          links.map((link) => (
            <button
              key={link}
              onClick={() => go(link.toLowerCase().replace(" ", "-"))}
              className="border-b border-black/20 py-4 text-left text-2xl font-bold"
            >
              {link}
            </button>
          ))}
        {panel === "area" && (
          <>
            <p className="mb-4">Select a neighbourhood in Lahore.</p>
            {areas.map((a) => (
              <button
                key={a}
                className="flex items-center gap-3 border-b border-black/15 py-4 text-left font-bold"
                onClick={() => {
                  setArea(a);
                  show("");
                }}
              >
                <MapPin size={18} />
                {a}
                {area === a && <Check className="ml-auto" />}
              </button>
            ))}
          </>
        )}
        {panel === "bag" && !items.length && (
          <div className="m-auto text-center">
            <ShoppingBag className="mx-auto mb-5" size={56} />
            <h3 className="mb-6 text-xl font-bold">Your bag is empty</h3>
            <Button onClick={() => go("menu")}>Explore menu</Button>
          </div>
        )}
        {panel === "bag" && !!items.length && (
          <>
            <button
              onClick={() => show("checkout")}
              className="mb-3 flex items-center gap-2 py-2 text-left font-bold"
            >
              <MapPin size={18} />
              {area ? area + ", Lahore" : "Lahore"}
              <span className="ml-auto text-sm underline">
                Delivery details
              </span>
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
                    src={"/" + p.id.split("-")[0] + ".webp"}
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
                      set={(v) => update({ ...bag, [p.id]: v })}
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
                Delivery<span>{money(delivery)}</span>
              </div>
              <div className="flex justify-between pb-3 text-xl font-bold">
                Total<span>{money(subtotal + delivery)}</span>
              </div>
              <Button
                size="lg"
                className="w-full"
                onClick={() => show("checkout")}
              >
                Checkout
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => show("")}
              >
                Keep browsing
              </Button>
            </div>
          </>
        )}
        {panel === "checkout" && (
          <form
            className="flex min-h-0 flex-1 flex-col gap-5 overflow-auto py-3"
            onSubmit={(e) => {
              e.preventDefault();
              setReceipt(
                items.map((p) => bag[p.id] + " × " + p.name).join(", ") +
                  " · " +
                  money(subtotal + delivery),
              );
              update({});
              show("success");
            }}
          >
            <p className="rounded-xl bg-sun/40 p-4">
              Demo checkout. Use a sample address. No payment or delivery will
              take place.
            </p>
            <label>
              Area in Lahore
              <select
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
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
              Total with delivery<span>{money(subtotal + delivery)}</span>
            </div>
            <Button size="lg">Place demo order</Button>
            <Button type="button" variant="ghost" onClick={() => show("bag")}>
              Back to bag
            </Button>
          </form>
        )}
        {panel === "success" && (
          <div className="my-auto text-center">
            <Check className="mx-auto mb-6 rounded-full bg-sun p-3" size={60} />
            <h3 className="text-2xl font-bold">Demo complete!</h3>
            <p className="my-4 font-bold">{receipt}</p>
            <p className="mb-6">No order was sent or charged.</p>
            <Button onClick={() => show("")}>Done</Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
