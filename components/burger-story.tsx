import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { burgers } from "@/lib/menu";

// The three vertical coordinates are percentages of the same stage. The entire
// layer wrapper moves, so changing the image width never changes its anchor.
type Layer = [
  asset: string,
  width: number,
  first: number,
  open: number,
  finish: number,
  insert?: number,
];
const recipes: Layer[][] = [
  [
    ["base", 0.94, 79, 94, 82],
    ["lettuce", 1.03, 69, 80, 73],
    ["beef", 1, 61, 66, 63],
    ["cheddar", 1, 48, 51, 50],
    ["onions", 0.94, 39, 37, 40, 0.41],
    ["pickles", 0.96, 36, 24.5, 35, 0.52],
    ["top", 0.95, 28, 7, 21],
  ],
  [
    ["base", 0.94, 72, 92, 79],
    ["lettuce", 1.03, 65, 74, 68, 0.4],
    ["fillet", 1.03, 53, 53, 53],
    ["mayo", 0.91, 41, 31, 37, 0.53],
    ["top", 0.96, 30, 10, 23],
  ],
  [
    ["base", 0.94, 71, 90, 78],
    ["bbqpatty", 1, 54, 66, 62],
    ["rings", 0.98, 44, 40, 44, 0.44],
    ["top", 0.96, 34, 12, 22],
  ],
];
const core = [
  [
    "Double beef",
    "Two patties hit the hot grill. Cheddar melts over the crisp edges.",
  ],
  [
    "Spicy bite",
    "Spicy sauce clings to every ridge of the crispy chicken fillet.",
  ],
  ["Smoky beef", "A glossy coat of smoky BBQ sauce goes over the beef."],
];
const toppings = [
  [
    "Fresh crunch",
    "Red onion slides in, followed by a layer of tangy pickles.",
  ],
  [
    "Cool crunch",
    "A bed of fresh lettuce and a layer of mayo cool down the heat.",
  ],
  [
    "Extra crunch",
    "Two golden onion rings land between the beef and the toasted bun.",
  ],
];
export function storyText(index: number, step: number) {
  const b = burgers[index];
  const [title, desc] =
    step === 1 ? core[index] : step === 2 ? toppings[index] : [b.name, b.desc];
  return {
    title,
    desc,
    tag: [
      b.tag,
      index === 1 ? "Fried chicken" : "On the grill",
      "The toppings",
      "All stacked up",
    ][step],
  };
}

export function useBurgerStory(
  root: RefObject<HTMLElement | null>,
  current: number,
) {
  const [step, setStep] = useState(0);
  const progress = useRef(0);
  const [playing, setPlaying] = useState(false);
  const player = useRef<ReturnType<typeof gsap.to> | null>(null);
  const stop = useCallback(() => {
    player.current?.kill();
    player.current = null;
    setPlaying(false);
  }, []);
  const opening = useRef<ReturnType<typeof gsap.timeline> | null>(null);
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const stage = root.current!;
    const track = stage.parentElement!;
    const mm = gsap.matchMedia();
    mm.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        portrait: "(max-aspect-ratio: 1/1)",
        landscape: "(orientation:landscape)",
        short: "(max-height:570px)",
      },
      (ctx) => {
        const { motion, portrait, short } = ctx.conditions!;
        if (!motion) {
          setStep(0);
          progress.current = 0;
          stop();
          return;
        }
        const layers = Array.from(
          stage.querySelectorAll<HTMLElement>(".food-layer"),
        );
        const recipe = recipes[current];
        const start = [
          [83, 73, 62, 46, 22],
          [80, 52, 23],
          [76, 54, 28],
        ][current];
        const stack = stage.querySelector<HTMLElement>(".burger-stack")!;
        const initial = layers.filter((_, i) => !recipe[i][5]);
        const depth = portrait ? 0.9 : short ? 0.82 : 0.87;
        const width = [0.465, 0.565, 0.62][current];
        let last = -1;
        let index = 0;
        const update = (p: number) => {
          progress.current = p;
          const next = p < 0.255 ? 0 : p < 0.44 ? 1 : p < 0.835 ? 2 : 3;
          if (next !== last) {
            setStep(next);
            last = next;
          }
        };
        gsap.set(stack, { visibility: "visible" });
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power2.inOut" },
          onUpdate() {
            update(this.progress());
          },
        });
        // A full-screen stage moves in depth while the individual pieces
        // translate relative to the camera. The timed and manual versions
        // both render from this same reversible timeline.
        tl.fromTo(
          ".story-meter",
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: "none" },
          0,
        )
          .fromTo(
            ".camera",
            { yPercent: portrait ? 2 : 6, scale: portrait ? 0.91 : 0.83 },
            {
              yPercent: portrait ? 1 : 4,
              scale: portrait ? 0.94 : 0.928,
              duration: 0.19,
            },
            0,
          )
          .to(
            ".camera",
            { yPercent: portrait ? -2 : -1.2, scale: depth, duration: 0.21 },
            0.192,
          )
          .to(
            ".camera",
            {
              yPercent: portrait ? 1 : 5,
              scale: portrait ? 0.945 : 0.84,
              duration: 0.22,
            },
            0.72,
          )
          .fromTo(stack, { rotation: -8 }, { rotation: -12, duration: 0.17 }, 0)
          .to(stack, { rotation: 1.5, duration: 0.22 }, 0.185)
          .to(
            stack,
            { rotation: -1.5, duration: 0.31, ease: "sine.inOut" },
            0.405,
          )
          .to(stack, { rotation: -9, duration: 0.192 }, 0.718)
          .to(
            ".hero-title",
            { yPercent: -50, opacity: 0, scale: 1.1, duration: 0.14 },
            0.115,
          )
          .to(
            ".hero-title",
            { yPercent: 0, opacity: 1, scale: 1, duration: 0.135 },
            0.835,
          )
          .to(".chapter", { opacity: 1, duration: 0.08 }, 0.256)
          .fromTo(
            ".chapter span",
            { xPercent: (i) => (i ? 42 : -42) },
            { xPercent: 0, duration: 0.14 },
            0.24,
          )
          .to(".chapter", { opacity: 0, scale: 1.08, duration: 0.112 }, 0.718);
        layers.forEach((layer, i) => {
          const [name, , first, open, finish, insert] = recipe[i];
          const side = i % 2 === 0 ? -1 : 1;
          const rim = name === "top" || name === "base";
          const spread = {
            xPercent: side * (rim ? 1.8 : 3.4),
            yPercent: open - 50,
            rotation: name === "top" ? -4 : name === "base" ? 2.5 : side * 2.3,
            scale: width,
          };
          if (insert) {
            const fly = insert - 0.032;
            // Drop in from above, then bank towards the centre. Each topping
            // lands at a different time, with a small recoil.
            tl.fromTo(
              layer,
              {
                xPercent: side * (portrait ? 52 : 78),
                yPercent: -109,
                rotation: side * 70,
                scale: 0.28,
                opacity: 0,
              },
              {
                xPercent: side * (portrait ? 35 : 46),
                yPercent: open - 81,
                rotation: side * 21,
                scale: width * 0.84,
                opacity: 1,
                duration: 0.102,
                ease: "power1.in",
              },
              fly,
            )
              .to(
                layer,
                {
                  ...spread,
                  yPercent: open - 48.7,
                  duration: 0.091,
                  ease: "power2.out",
                },
                fly + 0.102,
              )
              .to(layer, { yPercent: open - 50, duration: 0.028 }, fly + 0.193);
          } else {
            const j = index++,
              fraction = j / (initial.length - 1);
            tl.fromTo(
              layer,
              {
                xPercent: side * fraction,
                yPercent: start[j] - 50,
                rotation: side * fraction * 1.7,
                scale: 0.8,
              },
              {
                xPercent: 0,
                yPercent: first - 50,
                rotation: 0,
                scale: 0.845,
                duration: 0.115,
                ease: "power2.inOut",
              },
              fraction * 0.046,
            )
              .to(layer, { yPercent: first - 48.8, duration: 0.018 }, 0.161)
              .to(layer, { yPercent: first - 50, duration: 0.02 }, 0.179)
              .to(
                layer,
                { ...spread, duration: 0.18 },
                0.202 + fraction * 0.025,
              );
          }
          const close = 0.71 + (0.045 * i) / (recipe.length - 1);
          tl.to(
            layer,
            {
              xPercent: 0,
              yPercent: finish - 49.2,
              rotation: 0,
              scale: 0.835,
              duration: 0.14,
            },
            close,
          ).to(layer, { yPercent: finish - 50, duration: 0.022 }, close + 0.14);
        });
        tl.fromTo(
          ".hero-product",
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.056 },
          0.88,
        )
          .fromTo(stack, { opacity: 1 }, { opacity: 0, duration: 0.043 }, 0.893)
          .to(
            ".burst",
            { opacity: 0, scale: 0.45, rotation: 36, duration: 0.1 },
            0.133,
          )
          .to(
            ".burst",
            {
              opacity: 1,
              scale: 1,
              rotation: 10,
              duration: 0.102,
              ease: "back.out(1.4)",
            },
            0.886,
          )
          .to(".ground", { scaleX: 0.65, opacity: 0.55, duration: 0.2 }, 0.21)
          .to(".ground", { scaleX: 1, opacity: 1, duration: 0.18 }, 0.73);
        // The outer ingredients sweep across the whole viewport, keeping the
        // centre clear for the larger spread and the two side captions.
        const drift = [
          [-16, 75, -40, -185],
          [18, -96, 4, 74],
          [-30, 64, -63, 232],
          [0, 170, 52, -172],
          [-43, -186, -26, 193],
          [33, 157, 75, -206],
          [84, 190, 105, 284],
        ];
        stage
          .querySelectorAll<HTMLElement>(".garnish")
          .forEach((element, i) => {
            const [rest, spin, dx, dy] = drift[i];
            tl.to(
              element,
              {
                rotation: spin,
                xPercent: dx,
                yPercent: dy,
                opacity: i < 2 ? 0.86 : 0.48,
                scale: i < 2 ? 0.76 : 0.6,
                duration: 0.35,
              },
              0.04 + i * 0.008,
            )
              .to(
                element,
                {
                  rotation: spin + 23,
                  yPercent: dy - 18,
                  duration: 0.27,
                  ease: "sine.inOut",
                },
                0.445,
              )
              .to(
                element,
                {
                  xPercent: 0,
                  yPercent: 0,
                  rotation: rest,
                  opacity: 1,
                  scale: 1,
                  duration: 0.26,
                },
                0.736,
              );
          });
        const trigger = ScrollTrigger.create({
          trigger: track,
          start: "top top",
          end: () => "+=" + (track.offsetHeight - stage.offsetHeight),
          animation: tl,
          scrub: 0.42,
        });
        trigger.refresh();
        tl.progress(trigger.progress);
        update(trigger.progress);

        // The initial fall is a child transform so the scroll track can
        // already be moving while the last bun is landing.
        const drop = gsap.timeline({ paused: true });
        opening.current = drop;
        initial.forEach((layer, i) => {
          const f = i / (initial.length - 1);
          const el = layer.querySelector("img")!;
          drop
            .fromTo(
              el,
              {
                y: () => -stage.clientHeight * (1.48 - 0.64 * f),
                rotation: i % 2 ? -15 : 12,
                opacity: 0,
              },
              {
                y: 0,
                rotation: 0,
                duration: 0.76 - f * 0.18,
                ease: "power2.in",
              },
              i * 0.185,
            )
            .to(el, { opacity: 1, duration: 0.1 }, i * 0.185)
            .to(
              el,
              { y: -10, duration: 0.1, ease: "power1.out" },
              i * 0.185 + 0.76 - f * 0.18,
            )
            .to(
              el,
              { y: 0, duration: 0.14, ease: "power1.inOut" },
              i * 0.185 + 0.86 - f * 0.18,
            );
        });
        drop.fromTo(
          ".burst>div",
          { scale: 0.85 },
          { scale: 1, duration: 0.21 },
          0.85,
        );
        if (window.scrollY < 2) drop.play();
        else drop.progress(1);
        const interrupt = () => {
          stop();
          if (drop.isActive()) drop.timeScale(3);
        };
        const onKey = (e: KeyboardEvent) => {
          if (
            [
              "ArrowUp",
              "ArrowDown",
              "PageUp",
              "PageDown",
              "Home",
              "End",
              " ",
            ].includes(e.key)
          )
            interrupt();
        };
        const cancelLink = (e: Event) => {
          if ((e.target as Element).closest("a")) interrupt();
        };
        window.addEventListener("wheel", interrupt, { passive: true });
        window.addEventListener("touchmove", interrupt, { passive: true });
        window.addEventListener("keydown", onKey);
        stage.addEventListener("click", cancelLink);
        return () => {
          opening.current = null;
          window.removeEventListener("wheel", interrupt);
          window.removeEventListener("touchmove", interrupt);
          window.removeEventListener("keydown", onKey);
          stage.removeEventListener("click", cancelLink);
        };
      },
      stage,
    );
    return () => mm.revert();
  }, [root, current, stop]);
  useLayoutEffect(
    () => () => {
      player.current?.kill();
    },
    [],
  );
  function togglePlay() {
    if (player.current) {
      stop();
      return;
    }
    const stage = root.current!,
      track = stage.parentElement!;
    const origin = window.scrollY + track.getBoundingClientRect().top;
    const distance = track.offsetHeight - stage.offsetHeight;
    const restart = progress.current > 0.825;
    const start = restart
      ? 0
      : Math.min(1, Math.max(0, (window.scrollY - origin) / distance));
    const state = { t: start };
    if (restart) {
      window.scrollTo({ top: origin, behavior: "instant" });
      opening.current?.timeScale(1).restart();
    }
    setPlaying(true);
    player.current = gsap.to(state, {
      t: 1,
      ease: "none",
      duration: (1 - start) * 12,
      delay: restart ? 1.35 : 0,
      onUpdate: () =>
        window.scrollTo({
          top: origin + state.t * distance,
          behavior: "instant",
        }),
      onComplete: stop,
    });
  }
  function advance() {
    stop();
    const el = root.current!;
    const track = el.parentElement!;
    const max = track.offsetHeight - el.offsetHeight;
    const next =
      step === 3
        ? undefined
        : [0.2, 0.4, 0.68, 0.95].find((p) => p > progress.current + 0.018);
    if (max <= 1 || next === undefined)
      document.getElementById("menu")?.scrollIntoView();
    else
      window.scrollTo({
        top: window.scrollY + track.getBoundingClientRect().top + max * next,
        behavior: "smooth",
      });
  }
  return { step, advance, playing, togglePlay, stop };
}
export function BurgerStack({ current }: { current: number }) {
  return (
    <div className="burger-stack" aria-hidden="true">
      {recipes[current].map(([asset, width]) => (
        <div key={asset} className="food-layer">
          <img
            alt=""
            draggable="false"
            src={"/stack/" + asset + ".webp"}
            style={{ width: width * 100 + "%" }}
          />
        </div>
      ))}
    </div>
  );
}
