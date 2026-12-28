import { burgers } from "@/data/menu";

// The three vertical coordinates are percentages of the same stage. The entire
// layer wrapper moves, so changing the image width never changes its anchor.
export type Layer = [
  asset: string,
  width: number,
  first: number,
  open: number,
  finish: number,
  insert?: number,
];

export const recipes: Layer[][] = [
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

export const recipeStartOffsets: number[][] = [
  [83, 73, 62, 46, 22],
  [80, 52, 23],
  [76, 54, 28],
];

export const recipeWidths = [0.465, 0.565, 0.62] as const;

const coreCopy = [
  [
    "Double beef",
    "Two patties hit the hot grill. Cheddar melts over the crisp edges.",
  ],
  [
    "Spicy bite",
    "Spicy sauce clings to every ridge of the crispy chicken fillet.",
  ],
  ["Smoky beef", "A glossy coat of smoky BBQ sauce goes over the beef."],
] as const;

const toppingsCopy = [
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
] as const;

export function storyText(index: number, step: number) {
  const b = burgers[index];
  const [title, desc] =
    step === 1
      ? coreCopy[index]
      : step === 2
        ? toppingsCopy[index]
        : [b.name, b.desc];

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
