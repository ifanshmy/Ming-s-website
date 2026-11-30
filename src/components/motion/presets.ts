export const spring = {
  reveal: { type: "spring", stiffness: 90, damping: 26, mass: 1 }, // headlines, blocks
  item: { type: "spring", stiffness: 170, damping: 24, mass: 1 }, // list items, menu
  figure: { type: "spring", stiffness: 200, damping: 24, mass: 1 }, // numbers
  copy: { type: "spring", stiffness: 150, damping: 24, mass: 1 }, // body text
  veil: { type: "spring", stiffness: 70, damping: 24, mass: 1 }, // fades
  settle: { type: "spring", stiffness: 32, damping: 26, mass: 1 }, // slow dim
} as const;

export const stagger = { word: 0.09, copy: 0.03, letter: 0.03, item: 0.055 };
