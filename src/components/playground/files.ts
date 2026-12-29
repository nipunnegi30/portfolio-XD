import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import { slots } from "@/content/playground";
import type { Media } from "./arrange";

const IMAGE = /\.(avif|gif|jpe?g|png|svg|webp)$/i;
const VIDEO = /\.(m4v|mov|mp4|webm)$/i;

/** Server only. Everything in public/playground, in name order. While the site runs locally this is read on every refresh. */
export async function readPlayground(): Promise<Media[]> {
  const folder = path.join(process.cwd(), "public", "playground");
  let names: string[] = [];
  try { names = await readdir(folder); } catch { return []; }
  const skipped = names.filter((n) => !IMAGE.test(n) && !VIDEO.test(n) && !n.startsWith(".") && !/\.(txt|db|ini)$/i.test(n));
  if (skipped.length) console.warn(`Playground: these files are not images or videos a browser can show, so they were skipped: ${skipped.join(", ")}`);
  const files = names
    .filter((n) => !n.startsWith(".") && (IMAGE.test(n) || VIDEO.test(n)))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  if (files.length > slots.length) console.warn(`Playground: there are ${slots.length} cards, so these files are not shown: ${files.slice(slots.length).join(", ")}`);
  return Promise.all(files.slice(0, slots.length)
    .map(async (file): Promise<Media> => ({
      id: file, kind: VIDEO.test(file) ? "video" : "image", name: file.replace(/\.[^.]+$/, ""),
      // The time it was saved, so a file replaced under the same name shows at once.
      src: `/playground/${encodeURIComponent(file)}?v=${Math.round((await stat(path.join(folder, file))).mtimeMs)}`,
    })));
}
