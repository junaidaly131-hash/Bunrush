export const colors = {
  ink: "#16140e",
  inkHover: "#333128",
  sun: "#ffca25",
  sunHover: "#ffdc60",
  paper: "#fffaf0",
  tomato: "#ed3c20",
  tomatoAlt: "#ed4527",
  forest: "#103c30",
  peach: "#f5b7a6",
  blush: "#f9bbcc",
  focus: "#2554ac",
} as const;

export const heroPalettes = ["#ffca25", "#ffa563", "#ffb586"] as const;

export const cardSurfaces = {
  smash: "#ffd355",
  chicken: "#ffaf79",
  bbq: "#f8bcb0",
  fries: "#ffdf91",
  cola: "#c5dbb2",
} as const;

export type ColorToken = keyof typeof colors;
export type CardSurfaceKey = keyof typeof cardSurfaces;
