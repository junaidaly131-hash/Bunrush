"use client";

import { useState } from "react";
import { deliveryFee, inventory, money, type Bag } from "@/data/menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { drawerTitles, type DrawerPanel } from "./types";
import { NavPanel } from "./nav-panel";
import { AreaPanel } from "./area-panel";
import { BagPanel } from "./bag-panel";
import { CheckoutPanel } from "./checkout-panel";
import { SuccessPanel } from "./success-panel";

interface AppDrawerProps {
  panel: DrawerPanel;
  show: (panel: DrawerPanel) => void;
  bag: Bag;
  updateBag: (bag: Bag) => void;
  area: string;
  setArea: (area: string) => void;
}

export function AppDrawer({
  panel,
  show,
  bag,
  updateBag,
  area,
  setArea,
}: AppDrawerProps) {
  const [receipt, setReceipt] = useState("");
  const items = inventory.filter((p) => bag[p.id] > 0);
  const subtotal = items.reduce((a, p) => a + bag[p.id] * p.price, 0);

  const scrollToSection = (targetId: string) => {
    show("");
    setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView();
    }, 110);
  };

  const handleSubmitOrder = () => {
    const summary = items.map((p) => `${bag[p.id]} × ${p.name}`).join(", ");
    setReceipt(`${summary} · ${money(subtotal + deliveryFee)}`);
    updateBag({});
    show("success");
  };

  return (
    <Sheet
      open={!!panel}
      onOpenChange={(open) => {
        if (!open) show("");
      }}
    >
      <SheetContent
        className={
          panel === "links" || panel === "area" ? "overflow-y-auto" : undefined
        }
      >
        <SheetTitle className="display mb-2 text-4xl">
          {drawerTitles[panel]}
        </SheetTitle>
        <SheetDescription className="sr-only">
          Bunrush demo ordering and navigation
        </SheetDescription>

        {panel === "links" && <NavPanel onNavigate={scrollToSection} />}

        {panel === "area" && (
          <AreaPanel
            area={area}
            onSelect={(selected) => {
              setArea(selected);
              show("");
            }}
          />
        )}

        {panel === "bag" && (
          <BagPanel
            items={items}
            bag={bag}
            subtotal={subtotal}
            area={area}
            onUpdateBag={updateBag}
            onCheckout={() => show("checkout")}
            onClose={() => show("")}
            onBrowseMenu={() => scrollToSection("menu")}
          />
        )}

        {panel === "checkout" && (
          <CheckoutPanel
            area={area}
            subtotal={subtotal}
            onChangeArea={setArea}
            onSubmitOrder={handleSubmitOrder}
            onBack={() => show("bag")}
          />
        )}

        {panel === "success" && (
          <SuccessPanel receipt={receipt} onDone={() => show("")} />
        )}
      </SheetContent>
    </Sheet>
  );
}
