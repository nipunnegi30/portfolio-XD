import type { DoodleName } from "@/components/stickers/Doodle";
import type { Accent } from "./projects/types";

/**
 * The photos and videos are not listed here. They are read from the folder public/playground, and each file name is its caption.
 * This file holds the words around them and the places they can go.
 */
export const playground = {
  hint: "Drag around, open any card",
  /** Fill empty places with placeholders. Set to false before you publish, or once the board looks full enough. */
  placeholders: true,
  blankNames: { image: "Image name", video: "Video name" },
  blankText: "This is a placeholder. Put an image or video in the folder public/playground and its file name becomes this caption.",
  brokenText: "This browser cannot show this file. Saving it as a jpg or mp4 usually helps.",
};

export type NoteSide = "top-left" | "top" | "right" | "bottom" | "bottom-right" | "left";
export type Slot = { x: number; y: number; size: number; tilt: number; accent: Accent; note: NoteSide; blank: "image" | "video" };

/** The part of the board that holds the cards, in pixels. The grid goes on around it, but looking around stops soon after. */
export const board = { w: 1900, h: 1100 };
/** One place per card, so this list is also how many cards there are. Files fill it from the top down. size is roughly the width. */
export const slots: Slot[] = [
  { x: 330, y: 120, size: 160, tilt: 2, accent: "yellow", note: "top-left", blank: "image" },
  { x: 880, y: 340, size: 210, tilt: -5, accent: "blue", note: "top-left", blank: "video" },
  { x: 640, y: 100, size: 130, tilt: 6, accent: "green", note: "bottom", blank: "image" },
  { x: 180, y: 440, size: 115, tilt: 3, accent: "blue", note: "left", blank: "image" },
  { x: 1260, y: 150, size: 140, tilt: -3, accent: "pink", note: "right", blank: "video" },
  { x: 550, y: 480, size: 135, tilt: -6, accent: "yellow", note: "top", blank: "image" },
  { x: 1560, y: 470, size: 180, tilt: 4, accent: "green", note: "top-left", blank: "image" },
  { x: 1130, y: 800, size: 150, tilt: -3, accent: "pink", note: "right", blank: "video" },
];

export type StickerSpot = { x: number; y: number; size: number; tilt: number; accent: Accent; doodle: DoodleName; name: string };
/** Small extras. Empty the list for cards only. */
export const stickers: StickerSpot[] = [
  { x: 1090, y: 180, size: 54, tilt: 8, accent: "pink", doodle: "love", name: "Heart message sticker" },
  { x: 400, y: 790, size: 58, tilt: -8, accent: "yellow", doodle: "smiley", name: "Smiling sun sticker" },
  { x: 1500, y: 860, size: 54, tilt: 8, accent: "blue", doodle: "pinwheel", name: "Pinwheel sticker" },
];
