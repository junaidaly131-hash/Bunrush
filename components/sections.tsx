"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { areas, burgers, money, deliveryFee, type Product } from "@/lib/menu";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: reduce ? 0 : 0.55,
        delay: reduce ? 0 : delay,
        ease: [0.2, 0.78, 0.24, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// Both choices refer to the same inventory as the regular menu.
export function BurgerDuo({
  addPair,
}: {
  addPair: (first: Product, second: Product) => void;
}) {
  const [choices, setChoices] = useState([0, 1]);
  const reduce = useReducedMotion();
  const items = choices.map((index) => burgers[index]);
  function cycle(slot: number, direction: number) {
    setChoices((prev) =>
      prev.map((value, i) =>
        i === slot
          ? (value + direction + burgers.length) % burgers.length
          : value,
      ),
    );
  }
  return (
    <section id="duo" aria-labelledby="duo-heading">
      <div className="wrap duo-body">
        <Reveal>
          <span className="eyebrow">Mix &amp; match</span>
          <h2 className="display" id="duo-heading">
            Dinner for two
          </h2>
          <p>Pick a burger each or double up on your favourite.</p>
        </Reveal>
        <div className="duo-choices">
          {items.map((item, i) => (
            <Reveal key={i} delay={i * 0.12} className="duo-choice">
              <div className="duo-photo">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={item.id}
                    src={"/" + item.id + ".webp"}
                    alt=""
                    initial={{
                      y: "-32%",
                      rotate: i ? -14 : 14,
                      opacity: 0,
                      scale: 0.68,
                    }}
                    animate={{ y: 0, rotate: i ? 7 : -7, opacity: 1, scale: 1 }}
                    exit={{
                      y: "22%",
                      opacity: 0,
                      scale: 0.76,
                      transition: { duration: reduce ? 0 : 0.14 },
                    }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", bounce: 0.3, duration: 0.52 }
                    }
                  />
                </AnimatePresence>
              </div>
              <div
                className="duo-switch"
                role="group"
                aria-label={"Burger " + (i + 1)}
              >
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={"Previous choice for burger " + (i + 1)}
                  onClick={() => cycle(i, -1)}
                >
                  <ChevronLeft />
                </Button>
                <div aria-live="polite" aria-atomic="true">
                  <h3>{item.name}</h3>
                  <span>{money(item.price)}</span>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={"Next choice for burger " + (i + 1)}
                  onClick={() => cycle(i, 1)}
                >
                  <ChevronRight />
                </Button>
              </div>
            </Reveal>
          ))}
          <motion.span
            aria-hidden
            className="duo-plus"
            initial={{ rotate: -60, scale: 0.6 }}
            whileInView={{ rotate: 0, scale: 1 }}
            viewport={{ once: true }}
          >
            <Plus strokeWidth={3.5} />
          </motion.span>
        </div>
        <Button
          variant="sunshine"
          size="lg"
          onClick={() => addPair(items[0], items[1])}
        >
          <ShoppingBag size={20} />
          Add both · {money(items[0].price + items[1].price)}
        </Button>
      </div>
    </section>
  );
}

const questions = [
  [
    "Which burger has the most heat?",
    "The Crispy Chick pairs hot sauce with a crunchy chicken fillet. If you prefer a milder burger, try the Double Smash.",
  ],
  [
    "What comes with a meal?",
    "Each meal includes your choice of burger, a portion of golden fries and an iced cola. Dinner for Two contains just the two burgers you choose.",
  ],
  [
    "Can I change my delivery area?",
    "Yes. Choose a neighbourhood in the Delivery section or change the area at checkout. Your choice stays on this device.",
  ],
  [
    "How much is delivery?",
    money(deliveryFee) +
      " per bag, regardless of the number of burgers. You can check your total before checkout.",
  ],
  [
    "Will my order be delivered?",
    "Bunrush is a demo kitchen. Use a sample address to try checkout. No order goes to a restaurant and no payment is taken.",
  ],
];

export function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  return (
    <section className="wrap faq" id="faq" aria-labelledby="faq-heading">
      <Reveal>
        <span className="eyebrow">FAQs</span>
        <h2 className="display" id="faq-heading">
          Got questions?
        </h2>
      </Reveal>
      <div>
        {questions.map(([title, answer], i) => {
          const expanded = open === i;
          return (
            <Reveal key={title} className="question" delay={i * 0.045}>
              <h3>
                <button
                  aria-expanded={expanded}
                  aria-controls={"answer-" + i}
                  onClick={() => setOpen(expanded ? null : i)}
                >
                  {title}
                  <motion.span animate={{ rotate: expanded ? 45 : 0 }}>
                    <Plus />
                  </motion.span>
                </button>
              </h3>
              <motion.div
                id={"answer-" + i}
                aria-hidden={!expanded}
                initial={false}
                animate={{
                  height: expanded ? "auto" : 0,
                  opacity: expanded ? 1 : 0,
                }}
                transition={{
                  duration: reduce ? 0 : 0.28,
                  ease: [0.2, 0.75, 0.33, 1],
                }}
              >
                <p>{answer}</p>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function DeliveryArt() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const ride = useTransform(scrollYProgress, [0, 0.5, 1], [-112, 0, 98]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const reduce = useReducedMotion();
  return (
    <div ref={ref} className="delivery-art" aria-hidden="true">
      <svg
        viewBox="0 0 580 390"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <circle cx="292" cy="199" r="171" fill="#ffca25" stroke="none" />
        <g strokeWidth="4">
          <path
            d="M34 167h99m-80-15q7-22 24-13 15-41 44-4 27-5 29 17zM410 84h88m-71-14q3-17 23-13 11-32 37-9 21-2 26 22z"
            fill="#fffaf0"
          />
          <path d="M35 327h511m-475 19h112m77 0h240m-335 18h171" />
        </g>
        <motion.g style={{ x: reduce ? 0 : ride }}>
          {[176, 400].map((x) => (
            <g key={x} transform={"translate(" + x + " 283)"}>
              <circle r="44" fill="#16140e" />
              <circle r="29" fill="#fffaf0" />
              <motion.g
                style={{
                  rotate: reduce ? 0 : spin,
                  transformBox: "fill-box",
                  transformOrigin: "center",
                }}
              >
                <path d="M-17 0h34M0-17v34" strokeWidth="5" />
              </motion.g>
            </g>
          ))}
          <path d="M400 280l-52-153h-39" strokeWidth="13" />
          <path
            d="M332 162q27 94-39 107h-36l-13-65h-73q-67 0-73 76h198q55 0 80-69l-28-62z"
            fill="#ed4527"
          />
          <path d="M117 264q12-42 63-42h37q20 2 24 42z" fill="#fffaf0" />
          <path d="M145 239h47m-54 12h44" strokeWidth="4" />
          <rect
            x="125"
            y="183"
            width="135"
            height="23"
            rx="11"
            fill="#16140e"
          />
          <path d="M347 133l-16-43h-21" />
          <ellipse cx="304" cy="89" rx="17" ry="12" fill="#fffaf0" />
          <path d="M345 125q3-20 33-22v42q-31-1-33-20z" fill="#ed4527" />
          <path d="M378 103q24 19 0 42zM360 241q43-43 91 9z" fill="#fffaf0" />
          <g transform="rotate(-5 186 125)">
            <rect
              x="109"
              y="74"
              width="135"
              height="104"
              rx="14"
              fill="#fffaf0"
            />
            <rect
              x="102"
              y="61"
              width="148"
              height="26"
              rx="10"
              fill="#ed4527"
            />
            <image href="/bun.svg" x="143" y="98" width="66" height="65" />
          </g>
          <path
            d="M57 99h29m-62 26h60m-25 25h25m326-28h25m-29-18 17-11m-17 45 18 10"
            strokeWidth="5"
          />
        </motion.g>
      </svg>
    </div>
  );
}

export function Delivery({
  area,
  setArea,
}: {
  area: string;
  setArea: (value: string) => void;
}) {
  return (
    <section id="delivery" aria-labelledby="delivery-heading">
      <div className="wrap delivery-grid">
        <Reveal>
          <span className="eyebrow">
            <MapPin size={18} />
            Delivery areas
          </span>
          <h2 className="display" id="delivery-heading">
            Hello, Lahore!
          </h2>
          <p>Choose your neighbourhood for the demo checkout.</p>
          <div
            className="area-buttons"
            role="group"
            aria-label="Delivery areas"
          >
            {areas.map((name) => (
              <motion.button
                key={name}
                whileTap={{ scale: 0.94 }}
                aria-pressed={name === area}
                onClick={() => setArea(name)}
              >
                {area === name && <Check size={16} />}
                {name}
              </motion.button>
            ))}
          </div>
          <p className="route-status" aria-live="polite">
            {area ? "Deliver to " + area + " · " : ""}
            {money(deliveryFee)} per bag
          </p>
          <Button asChild>
            <a href="#menu">
              Browse menu <ArrowRight size={18} />
            </a>
          </Button>
        </Reveal>
        <DeliveryArt />
      </div>
    </section>
  );
}

// A single-question picker fills the final space in the full menu grid.
export function FlavourFinder({ add }: { add: (item: Product) => void }) {
  const [pick, choose] = useState<number | null>(null);
  const item = pick === null ? null : burgers[pick];
  return (
    <div className="finder">
      <span className="eyebrow">Flavour finder</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pick ?? "question"}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {item ? (
            <>
              <img src={"/" + item.id + ".webp"} alt="" />
              <h3 className="display" aria-live="polite">
                {item.name}
              </h3>
              <Button onClick={() => add(item)}>
                Add · {money(item.price)}
              </Button>
              <button
                className="block mx-auto mt-3 underline font-bold"
                onClick={() => choose(null)}
              >
                Pick again
              </button>
            </>
          ) : (
            <>
              <h3 className="display">What are you craving?</h3>
              {["Cheesy beef", "Spicy chicken", "Smoky BBQ sauce"].map(
                (label, i) => (
                  <Button
                    key={label}
                    variant="outline"
                    onClick={() => choose(i)}
                  >
                    {label}
                    <ArrowRight size={18} />
                  </Button>
                ),
              )}
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function FlavourStrip() {
  const strip = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: strip,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-13%"]);
  const reduce = useReducedMotion();
  return (
    <div ref={strip} className="flavour-strip" aria-hidden="true">
      <motion.div className="display" style={{ x: reduce ? 0 : x }}>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i}>
            Crispy edges <img src="/bun.svg" alt="" /> Toasted buns{" "}
            <img src="/bun.svg" alt="" /> Melted cheddar{" "}
            <img src="/bun.svg" alt="" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
