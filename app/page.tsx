"use client";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  MapPin,
  Menu,
  Mouse,
  Play,
  Pause,
  RotateCcw,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import {
  BurgerDuo,
  Delivery,
  FlavourFinder,
  FlavourStrip,
  Questions,
  Reveal,
} from "@/components/sections";
import { Button } from "@/components/ui/button";
import {
  burgers,
  sides,
  meals,
  inventory,
  money,
  areas,
  type Bag,
  type Product,
} from "@/lib/menu";
import Drawer, { Counter, type Panel } from "@/components/bag";
import { useFoodMotion } from "@/components/motion";

import {
  BurgerStack,
  storyText,
  useBurgerStory,
} from "@/components/burger-story";

const links = ["Home", "Menu", "Deals", "Duo", "Our Story", "Delivery", "FAQ"];
const palettes = ["#ffca25", "#ffa563", "#ffb586"];
const groups = ["All", "Burgers", "Sides", "Drinks"];
const menus = [[...burgers, ...sides], burgers, [sides[0]], [sides[1]]];
function Logo() {
  return (
    <a
      href="#home"
      aria-label="Bunrush home"
      className="brand flex items-center"
    >
      <img src="/bun.svg" alt="" />
      Bunrush
    </a>
  );
}
function ItemImage({ id }: { id: string }) {
  return <img draggable="false" alt="" src={"/" + id + ".webp"} />;
}
export default function Page() {
  const [current, select] = useState(0);
  const [qty, setQty] = useState(1);
  const [group, filter] = useState(0);
  const [meal, choose] = useState(0);
  const [bag, update] = useState<Bag>({});
  const [area, setArea] = useState("");
  const [panel, show] = useState<Panel>("");
  const [ready, setReady] = useState(false);
  const hero = useRef<HTMLElement>(null);
  const finger = useRef([0, 0]);
  const product = burgers[current];
  const total = Object.values(bag).reduce((a, b) => a + b, 0);
  useFoodMotion(hero);
  const { step, advance, playing, togglePlay, stop } = useBurgerStory(
    hero,
    current,
  );
  useEffect(() => {
    if (panel) stop();
  }, [panel, stop]);
  const copy = storyText(current, step);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("bunrush") || "{}");
      if (areas.includes(saved.area)) setArea(saved.area);
      const next: Bag = {};
      for (const { id } of inventory) {
        const count = saved.bag?.[id];
        if (Number.isInteger(count) && count > 0 && count <= 99)
          next[id] = count;
      }
      update(next);
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("bunrush", JSON.stringify({ area, bag }));
      } catch {}
  }, [bag, area, ready]);
  function slide(i: number) {
    select((i + burgers.length) % burgers.length);
    setQty(1);
  }
  function add(p: Product, count = 1) {
    update((b) => ({ ...b, [p.id]: Math.min(99, (b[p.id] || 0) + count) }));
    show("bag");
  }
  function addPair(first: Product, second: Product) {
    update((prev) => {
      const next = { ...prev };
      for (const item of [first, second])
        next[item.id] = Math.min(99, (next[item.id] || 0) + 1);
      return next;
    });
    show("bag");
  }
  const bagButton = (
    <Button className="bag-btn" onClick={() => show("bag")}>
      <ShoppingBag size={18} />
      Bag<span className="count">{total}</span>
    </Button>
  );
  return (
    <MotionConfig reducedMotion="user">
      <main>
        <div className="story-track" id="home">
          <section
            className="story-stage"
            data-step={step}
            data-recipe={product.id}
            ref={hero}
            aria-label="Featured burgers"
            style={{ "--hero": palettes[current] } as React.CSSProperties}
          >
            <header className="wrap flex items-center justify-between">
              <Logo />
              <nav className="links flex items-center">
                {links.map((l) => (
                  <a key={l} href={"#" + l.toLowerCase().replace(" ", "-")}>
                    {l}
                  </a>
                ))}
              </nav>
              <div className="actions flex items-center">
                <button
                  onClick={() => show("area")}
                  className="location flex items-center gap-1.5 font-bold"
                  aria-label={"Choose delivery area, " + (area || "Lahore")}
                >
                  <MapPin size={19} />
                  <span>{area || "Lahore"}</span>
                  <ChevronDown size={16} />
                </button>
                {bagButton}
                <Button
                  variant="ghost"
                  size="icon"
                  className="mobile-menu"
                  onClick={() => show("links")}
                  aria-label="Open navigation"
                >
                  <Menu />
                </Button>
              </div>
            </header>

            <div className="showcase">
              <h1 className="hero-title display" aria-label={product.name}>
                <span key={product.id} className="switch">
                  {product.name}
                </span>
              </h1>
              <div className="chapter display" aria-hidden="true">
                {copy.title.split(" ").map((word, i) => (
                  <span key={i}>
                    <b className="switch" key={word}>
                      {word}
                    </b>
                  </span>
                ))}
              </div>
              <div className="recipe-note" aria-live="polite">
                <div key={copy.tag} className="switch">
                  <div className="eyebrow">
                    <Flame size={18} fill="currentColor" />
                    {copy.tag}
                  </div>
                  <p>{copy.desc}</p>
                </div>
              </div>
              <div
                className="visual"
                onTouchStart={(e) => {
                  finger.current = [e.touches[0].clientX, e.touches[0].clientY];
                }}
                onTouchEnd={(e) => {
                  const d = e.changedTouches[0].clientX - finger.current[0];
                  if (
                    Math.abs(e.changedTouches[0].clientY - finger.current[1]) >
                    Math.abs(d)
                  )
                    return;
                  if (Math.abs(d) > 55) slide(current - Math.sign(d));
                }}
              >
                <div className="atmosphere" aria-hidden="true">
                  <div className="garnish garnish-a">
                    <ItemImage id="pickle" />
                  </div>
                  <div className="garnish garnish-b">
                    <ItemImage id="onion" />
                  </div>
                  <div className="garnish garnish-c">
                    <ItemImage id="leaf" />
                  </div>
                  <div className="garnish seeds-a">
                    <ItemImage id="seeds" />
                  </div>
                  <div className="garnish seeds-b">
                    <ItemImage id="seeds" />
                  </div>

                  <div className="garnish seeds-c">
                    <ItemImage id="seeds" />
                  </div>
                  <div className="garnish edge-leaf">
                    <ItemImage id="leaf" />
                  </div>
                </div>
                <div className="scene">
                  <div className="ground" />
                  <div className="camera">
                    <BurgerStack current={current} />
                    <div className="hero-product">
                      <div key={product.id} className="floating">
                        <img
                          src={"/" + product.id + ".webp"}
                          alt={product.name + " burger"}
                          draggable="false"
                          fetchPriority="high"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="burst" aria-label={money(product.price)}>
                    <div>
                      Rs.<strong>{product.price}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="controls wrap">
              <div className="playback">
                <button
                  className="play-story"
                  onClick={togglePlay}
                  aria-label={
                    playing
                      ? "Pause story"
                      : step === 3
                        ? "Replay story"
                        : "Play story"
                  }
                  title={
                    playing
                      ? "Pause story"
                      : step === 3
                        ? "Replay story"
                        : "Play story"
                  }
                >
                  {playing ? (
                    <Pause size={17} fill="currentColor" />
                  ) : step === 3 ? (
                    <RotateCcw size={18} />
                  ) : (
                    <Play size={16} fill="currentColor" />
                  )}
                </button>
                <button
                  onClick={advance}
                  className="scroll flex items-center gap-2"
                >
                  <Mouse size={20} strokeWidth={1.7} />
                  <span className="motion-label">
                    {step === 3
                      ? "Explore menu"
                      : playing
                        ? "Next step"
                        : "Scroll to build"}
                  </span>
                  <span className="static-label">Explore menu</span>
                </button>
              </div>
              <div
                className="picker flex items-center"
                role="group"
                aria-label="Choose featured burger"
              >
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Previous burger"
                  onClick={() => slide(current - 1)}
                >
                  <ChevronLeft />
                </Button>
                {burgers.map((b, i) => (
                  <button
                    key={b.id}
                    aria-pressed={current === i}
                    aria-label={"Show " + b.name}
                    onClick={() => slide(i)}
                    className="thumb"
                  >
                    <ItemImage id={b.id} />
                  </button>
                ))}
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Next burger"
                  onClick={() => slide(current + 1)}
                >
                  <ChevronRight />
                </Button>
              </div>
              <div className="buy flex items-center gap-4">
                <Counter value={qty} label={product.name} set={setQty} />
                <Button size="lg" onClick={() => add(product, qty)}>
                  <ShoppingBag size={20} />
                  Add to bag
                </Button>
              </div>
            </div>
            <div className="story-meter" aria-hidden="true" />
          </section>
        </div>
        <FlavourStrip />
        <section id="menu" className="wrap menu-section">
          <Reveal className="menu-heading flex flex-wrap items-center justify-between gap-6">
            <h2 className="display">Our menu</h2>
            <div className="filters flex gap-2">
              {groups.map((g, i) => (
                <Button
                  key={g}
                  variant={i === group ? "default" : "outline"}
                  aria-pressed={group === i}
                  onClick={() => filter(i)}
                >
                  {g}
                </Button>
              ))}
            </div>
          </Reveal>
          <div className="menu-grid grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {menus[group].map((p, i) => (
              <Reveal
                key={p.id}
                delay={(i % 3) * 0.07}
                className="flex flex-col"
              >
                <motion.article
                  layout="position"
                  className="flex grow flex-col"
                >
                  <div className={"card-image " + p.id}>
                    <ItemImage id={p.id} />
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <h3 className="text-2xl font-black tracking-tight">
                      {p.name}
                    </h3>
                    <strong className="text-lg">{money(p.price)}</strong>
                  </div>
                  <p className="mt-2 mb-4 max-w-[42ch] grow">{p.desc}</p>
                  <Button
                    variant="outline"
                    onClick={() => add(p)}
                    aria-label={"Add " + p.name + " to bag"}
                  >
                    <Plus size={19} />
                    Add to bag
                  </Button>
                </motion.article>
              </Reveal>
            ))}
            {group === 0 && (
              <Reveal delay={0.14}>
                <FlavourFinder add={add} />
              </Reveal>
            )}
          </div>
        </section>
        <section id="deals">
          <div className="wrap deal-section">
            <div className="combo">
              <div className="meal-fries">
                <ItemImage id="fries" />
              </div>
              <div className="meal-cola">
                <ItemImage id="cola" />
              </div>
              <div className="meal-burger">
                <ItemImage key={meal} id={burgers[meal].id} />
              </div>
            </div>
            <Reveal className="deal-text">
              <span className="eyebrow">Save Rs. 120</span>
              <h2 className="display">Make it a meal</h2>
              <p>
                Pick a burger. Get golden fries and an iced cola with it for Rs.
                350 extra.
              </p>
              <div className="relative mt-5">
                <select
                  aria-label="Choose a burger for your meal"
                  value={meal}
                  onChange={(e) => choose(+e.target.value)}
                >
                  {burgers.map((b, i) => (
                    <option key={b.id} value={i}>
                      {b.name}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-4 right-5"
                  size={20}
                />
              </div>
              <Button
                size="lg"
                className="mt-3 w-full"
                onClick={() => add(meals[meal])}
              >
                <ShoppingBag size={19} />
                Add meal · {money(meals[meal].price)}
              </Button>
            </Reveal>
          </div>
        </section>
        <BurgerDuo addPair={addPair} />
        <section id="our-story" className="wrap story">
          <Reveal>
            <motion.img
              src="/bun.svg"
              alt=""
              className="mx-auto mb-6 w-24"
              initial={{ rotate: 25, scale: 0.55 }}
              whileInView={{ rotate: -12, scale: 1 }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.65 }}
              viewport={{ once: true }}
            />
            <h2 className="display">Our story</h2>
            <p>
              Bunrush started with a late-night craving in Lahore. We wanted a
              burger with crispy edges, a soft toasted bun and just enough
              pickle to cut through the cheese. That’s how the Double Smash
              earned its spot at the top of our menu.
            </p>
            <Button asChild>
              <a href="#menu">Explore menu</a>
            </Button>
          </Reveal>
        </section>
        <Delivery area={area} setArea={setArea} />
        <Questions />
        <footer>
          <nav className="wrap footer-links" aria-label="Footer">
            {links.slice(1).map((link) => (
              <a key={link} href={"#" + link.toLowerCase().replace(" ", "-")}>
                {link}
              </a>
            ))}
          </nav>
          <div className="wrap flex flex-wrap items-center justify-between gap-5">
            <Logo />
            <p>Demo kitchen · Lahore, Pakistan</p>
            <a className="font-bold" href="#home">
              Back to top
            </a>
          </div>
        </footer>
        {total > 0 && <StickyBag count={total} open={() => show("bag")} />}
        <Drawer {...{ panel, show, bag, update, area, setArea, links }} />
      </main>
    </MotionConfig>
  );
}
function StickyBag({ count, open }: { count: number; open: () => void }) {
  const [visible, set] = useState(false);
  useEffect(() => {
    const onScroll = () =>
      set(
        (document.getElementById("home")?.getBoundingClientRect().bottom ?? 0) <
          window.innerHeight - 80,
      );
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return visible ? (
    <Button
      onClick={open}
      className="bag-btn fixed right-5 bottom-5 z-30 shadow-xl ring-2 ring-white"
    >
      <ShoppingBag size={18} />
      Bag<span className="count">{count}</span>
    </Button>
  ) : null;
}
