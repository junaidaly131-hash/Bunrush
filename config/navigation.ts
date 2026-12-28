export interface NavLink {
  label: string;
  id: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", id: "home", href: "#home" },
  { label: "Menu", id: "menu", href: "#menu" },
  { label: "Deals", id: "deals", href: "#deals" },
  { label: "Duo", id: "duo", href: "#duo" },
  { label: "Our Story", id: "our-story", href: "#our-story" },
  { label: "Delivery", id: "delivery", href: "#delivery" },
  { label: "FAQ", id: "faq", href: "#faq" },
];

export const footerLinks = navLinks.slice(1);

export const brandInfo = {
  name: "Bunrush",
  city: "Lahore",
  tagline: "Demo kitchen · Lahore, Pakistan",
  logoSrc: "/bun.svg",
} as const;
