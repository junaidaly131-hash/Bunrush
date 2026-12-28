"use client";

import { motion } from "framer-motion";
import { brandInfo } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { DisplayHeading } from "@/components/ui/typography";
import { Reveal } from "@/components/ui/reveal";

export function StorySection() {
  return (
    <section id="our-story" className="wrap story">
      <Reveal>
        <motion.img
          src={brandInfo.logoSrc}
          alt=""
          className="mx-auto mb-6 w-24"
          initial={{ rotate: 25, scale: 0.55 }}
          whileInView={{ rotate: -12, scale: 1 }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.65 }}
          viewport={{ once: true }}
        />
        <DisplayHeading>Our story</DisplayHeading>
        <p>
          Bunrush started with a late-night craving in Lahore. We wanted a
          burger with crispy edges, a soft toasted bun and just enough pickle to
          cut through the cheese. That’s how the Double Smash earned its spot at
          the top of our menu.
        </p>
        <Button asChild>
          <a href="#menu">Explore menu</a>
        </Button>
      </Reveal>
    </section>
  );
}
