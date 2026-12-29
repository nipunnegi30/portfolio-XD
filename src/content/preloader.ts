import { site } from "./site";

/** The loading screen. The first line changes to the second when the count passes 70. */
export const preloader = {
  loading: "Loading",
  almost: "Almost there",
  label: site.tagline,
  /** What to try while it loads, and the name on the mouse over the number. */
  hint: "Drag to draw a frame",
  move: "Move",
  skip: "Skip",
  skipLabel: "Skip the loading screen",
  skipKey: "Esc",
};
