import type { Picture } from "@/components/ImageSlot";
import type { Accent } from "./projects/types";

export type Item =
  | { id: string; kind: "picture"; x: number; y: number; w: number; h: number; tilt: number; accent: Accent; picture: Picture }
  | { id: string; kind: "note"; x: number; y: number; tilt: number; accent: Accent; text: string };

/** Positions are in pixels on a 2000 by 1300 board. */
export const board = { w: 2000, h: 1300 };
export const items: Item[] = [
  { id: "hills", kind: "picture", x: 120, y: 120, w: 340, h: 340, tilt: -4, accent: "green", picture: { alt: "Drawing of green hills and a pale sun", art: "hills" } },
  { id: "n1", kind: "note", x: 380, y: 90, tilt: 5, accent: "blue", text: "things that never became projects" },
  { id: "desk", kind: "picture", x: 620, y: 210, w: 400, h: 400, tilt: 3, accent: "yellow", picture: { alt: "Drawing of a desk with a screen and a mug", art: "desk" } },
  { id: "n2", kind: "note", x: 540, y: 570, tilt: -6, accent: "pink", text: "move me around" },
  { id: "stack", kind: "picture", x: 230, y: 600, w: 300, h: 300, tilt: 6, accent: "pink", picture: { alt: "Drawing of balanced shapes", art: "stack" } },
  { id: "drum", kind: "picture", x: 1140, y: 110, w: 480, h: 320, tilt: -3, accent: "blue", picture: { alt: "Drawing of a washing machine drum", art: "drum" } },
  { id: "arrow", kind: "picture", x: 1240, y: 560, w: 420, h: 280, tilt: 5, accent: "pink", picture: { alt: "Drawing of an arrow", art: "arrow" } },
  { id: "n3", kind: "note", x: 1090, y: 500, tilt: 4, accent: "yellow", text: "swap these for your own" },
  { id: "pages", kind: "picture", x: 700, y: 800, w: 420, h: 280, tilt: -5, accent: "green", picture: { alt: "Drawing of an open book", art: "pages" } },
  { id: "portrait", kind: "picture", x: 1480, y: 900, w: 280, h: 280, tilt: 4, accent: "yellow", picture: { alt: "Drawing of a person", art: "portrait" } },
];
