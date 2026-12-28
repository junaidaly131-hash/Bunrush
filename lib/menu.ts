export const burgers = [
  {
    id: "smash",
    name: "Double Smash",
    price: 890,
    tag: "Best seller",
    desc: "Two smashed beef patties, melted cheddar, pickles, red onion, lettuce and Rush sauce.",
  },
  {
    id: "chicken",
    name: "Crispy Chick",
    price: 790,
    tag: "Spicy pick",
    desc: "Crunchy fried chicken, a kick of hot sauce, crisp lettuce and cool mayo on a toasted sesame bun.",
  },
  {
    id: "bbq",
    name: "Smoky BBQ",
    price: 850,
    tag: "Grill pick",
    desc: "Smashed beef, melted cheddar, golden onion rings and a generous drizzle of smoky BBQ sauce.",
  },
];
export const sides = [
  {
    id: "fries",
    name: "Golden Fries",
    price: 290,
    desc: "Crispy, lightly salted and served hot.",
  },
  {
    id: "cola",
    name: "Iced Cola",
    price: 180,
    desc: "A chilled cola poured over ice.",
  },
];
export const meals = burgers.map((b) => ({
  ...b,
  id: b.id + "-meal",
  name: b.name + " Meal",
  price: b.price + 350,
  desc: "With golden fries and iced cola.",
}));
export const inventory = [...burgers, ...sides, ...meals];
export const money = (n: number) => "Rs. " + n.toLocaleString("en-US");
export type Product = (typeof inventory)[number];
export type Bag = Record<string, number>;
export const areas = [
  "Gulberg",
  "DHA",
  "Johar Town",
  "Model Town",
  "Bahria Town",
];

export const deliveryFee = 120;
