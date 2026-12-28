"use client";

import { useCallback, useState } from "react";
import { MotionConfig } from "framer-motion";
import { useBag } from "@/hooks/use-bag";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero/hero-section";
import { FlavourStrip } from "@/components/sections/flavour-strip";
import { MenuSection } from "@/components/sections/menu/menu-section";
import { DealsSection } from "@/components/sections/deals-section";
import { DuoSection } from "@/components/sections/duo-section";
import { StorySection } from "@/components/sections/story-section";
import { DeliverySection } from "@/components/sections/delivery/delivery-section";
import { FaqSection } from "@/components/sections/faq-section";
import { AppDrawer } from "@/components/drawer/app-drawer";
import type { DrawerPanel } from "@/components/drawer/types";

export default function HomePage() {
  const [panel, setPanel] = useState<DrawerPanel>("");
  const openBag = useCallback(() => setPanel("bag"), []);

  const { bag, setBag, area, setArea, totalCount, addItem, addPair } =
    useBag(openBag);

  return (
    <MotionConfig reducedMotion="user">
      <Header
        area={area}
        bagCount={totalCount}
        onOpenArea={() => setPanel("area")}
        onOpenBag={openBag}
        onOpenMenu={() => setPanel("links")}
      />

      <main>
        <HeroSection drawerOpen={!!panel} onAdd={addItem} />
        <FlavourStrip />
        <MenuSection onAdd={addItem} />
        <DealsSection onAdd={addItem} />
        <DuoSection onAddPair={addPair} />
        <StorySection />
        <DeliverySection area={area} setArea={setArea} />
        <FaqSection />
        <Footer />
      </main>

      <AppDrawer
        panel={panel}
        show={setPanel}
        bag={bag}
        updateBag={setBag}
        area={area}
        setArea={setArea}
      />
    </MotionConfig>
  );
}
