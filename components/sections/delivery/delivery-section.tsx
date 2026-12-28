"use client";

import { motion } from "framer-motion";
import { areas, deliveryFee, money } from "@/data/menu";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { DisplayHeading, Eyebrow } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";
import { DeliveryArt } from "./delivery-art";

interface DeliverySectionProps {
  area: string;
  setArea: (value: string) => void;
}

export function DeliverySection({ area, setArea }: DeliverySectionProps) {
  return (
    <section id="delivery" aria-labelledby="delivery-heading">
      <div className="wrap delivery-grid">
        <Reveal>
          <Eyebrow>
            <Icons.MapPin size={18} />
            Delivery areas
          </Eyebrow>
          <DisplayHeading id="delivery-heading">Hello, Lahore!</DisplayHeading>
          <p>Choose your neighbourhood for the demo checkout.</p>
          <div
            className="area-buttons"
            role="group"
            aria-label="Delivery areas"
          >
            {areas.map((name) => (
              <motion.button
                type="button"
                key={name}
                whileTap={{ scale: 0.94 }}
                aria-pressed={name === area}
                onClick={() => setArea(name)}
              >
                {area === name && <Icons.Check size={16} />}
                {name}
              </motion.button>
            ))}
          </div>
          <p className="route-status" aria-live="polite">
            {area ? `Deliver to ${area} · ` : ""}
            {money(deliveryFee)} per bag
          </p>
          <Button asChild>
            <a href="#menu">
              Browse menu <Icons.ArrowRight size={18} />
            </a>
          </Button>
        </Reveal>
        <DeliveryArt />
      </div>
    </section>
  );
}
