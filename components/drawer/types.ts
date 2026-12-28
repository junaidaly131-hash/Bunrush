export type DrawerPanel = "bag" | "area" | "checkout" | "success" | "links" | "";

export const drawerTitles: Record<DrawerPanel, string> = {
  bag: "Your bag",
  area: "Delivery area",
  checkout: "Checkout",
  success: "Order preview",
  links: "Bunrush",
  "": "",
};
