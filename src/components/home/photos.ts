import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { Picture } from "@/components/ImageSlot";
import { home } from "@/content/home";
import { site } from "@/content/site";

const FOLDER = "my-photos";
/** nav is the photo in the bar, and the small one everywhere else. The other two sit next to the name on the home page. */
const SPOTS = ["nav", "home-left", "home-right"] as const;
type Spot = (typeof SPOTS)[number];

/**
 * Server only. The photos in public/my-photos. A file named after a spot goes there, for example nav.jpg.
 * Files with other names fill the spots that are left, in name order. With fewer photos than spots, the first one is used again.
 * While the site runs locally this is read on every refresh.
 */
export const myPhotos = cache((): Record<Spot, Picture> => {
  const folder = path.join(process.cwd(), "public", FOLDER);
  let names: string[] = [];
  try { names = readdirSync(folder).sort((a, b) => a.localeCompare(b, "en", { numeric: true })); } catch { /* No folder, no photos. */ }
  const files = names.filter((n) => /\.(avif|jpe?g|png|webp)$/i.test(n) && !n.startsWith("."));
  const skipped = names.filter((n) => !files.includes(n) && !n.startsWith(".") && !/\.(txt|db|ini)$/i.test(n));
  if (skipped.length) console.warn(`My photos: save these as jpg, png or webp first, a browser cannot show them here: ${skipped.join(", ")}`);

  const spotOf = (file: string) => SPOTS.find((s) => s === file.replace(/\.[^.]+$/, "").trim().toLowerCase());
  const others = files.filter((f) => !spotOf(f));
  const chosen = SPOTS.map((s) => files.find((f) => spotOf(f) === s) ?? others.shift());
  const first = chosen.find(Boolean);
  const picture = (file = first): Picture => file
    // The time it was saved, so a photo replaced under the same name shows at once. Faces are usually above the middle.
    ? { ...home.me, alt: site.fullName, src: `/${FOLDER}/${encodeURIComponent(file)}?v=${Math.round(statSync(path.join(folder, file)).mtimeMs)}`, focus: "50% 20%" }
    : home.me;
  return { nav: picture(chosen[0]), "home-left": picture(chosen[1]), "home-right": picture(chosen[2]) };
});
