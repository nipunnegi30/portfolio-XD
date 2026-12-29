import type { Accent } from "@/content/projects/types";
import { playground, slots, stickers, type Slot, type StickerSpot } from "@/content/playground";

/** src is missing on a placeholder. */
export type Media = { id: string; kind: "image" | "video"; name: string; src?: string };
type Place = { id: string; x: number; y: number; size: number };
export type Card = Place & Omit<Slot, "x" | "y" | "size" | "blank"> & { type: "card"; media: Media };
export type StickerItem = Place & Omit<StickerSpot, "x" | "y" | "size"> & { type: "sticker" };
export type Item = Card | StickerItem;

/** A caption never has the same colour as the card it is stuck to. */
export const noteAccent: Record<Accent, Accent> = { blue: "yellow", yellow: "blue", green: "pink", pink: "green" };

/** Gives every file a place. Places without a file get a placeholder, and files without a place are left out. */
export function arrange(files: Media[]): Item[] {
  const cards = slots.flatMap(({ blank, ...slot }, i): Card[] => {
    const media = files[i] ?? (playground.placeholders ? { id: `blank-${i}`, kind: blank, name: playground.blankNames[blank] } : null);
    return media ? [{ ...slot, type: "card", id: media.id, media }] : [];
  });
  return [...cards, ...stickers.map((st, i): StickerItem => ({ ...st, type: "sticker", id: `sticker-${i}` }))];
}
