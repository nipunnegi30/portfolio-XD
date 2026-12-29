import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { Project } from "@/content/projects/types";
import type { Picture } from "./ImageSlot";

const PUBLIC = path.join(process.cwd(), "public");

/** Server only. Adds the time a file in /public was saved, so a picture replaced under the same name shows at once. */
export const fresh = cache((src: string) => {
  try { return `${src}?v=${Math.round(statSync(path.join(PUBLIC, src)).mtimeMs)}`; } catch { return src; }
});

/** The newest picture in a folder of public/projects/<slug>, whatever it is called. */
const newest = cache((slug: string, folder: string) => {
  const place = path.join(PUBLIC, "projects", slug, folder);
  let names: string[] = [];
  try { names = readdirSync(place); } catch { return undefined; }
  const [file] = names
    .filter((n) => /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(n) && !n.startsWith("."))
    .map((name) => ({ name, saved: statSync(path.join(place, name)).mtimeMs }))
    .sort((a, b) => b.saved - a.saved);
  return file && { path: path.join(place, file.name), src: `/projects/${slug}/${folder}/${encodeURIComponent(file.name)}?v=${Math.round(file.saved)}` };
});
type File = NonNullable<ReturnType<typeof newest>>;

/** True if more than half of the picture's edge is see-through. Rounded corners alone do not count. Uses sharp, which comes with Next.js. */
const seeThrough = cache(async (file: string) => {
  try {
    const { default: sharp } = await import("sharp");
    /* Read first: given a path, sharp keeps the file open, and Windows then refuses to replace or delete it. */
    const n = 16, pixels = await sharp(readFileSync(file)).resize(n, n, { fit: "fill" }).ensureAlpha().raw().toBuffer();
    const edge = Array.from({ length: n * n }, (_, i) => i).filter((i) => i < n || i >= n * (n - 1) || i % n === 0 || i % n === n - 1);
    return edge.filter((i) => pixels[i * 4 + 3] < 128).length > edge.length / 2;
  } catch { return false; }
});

/**
 * Server only. The pictures of a project, from the folders in public/projects/<slug>: "case-study-hero" for the top of the case study,
 * "project-card" for its card, and "hover" for what the card shows while it is pointed at. A hero or a card picture alone is used for both.
 * With neither, both show the drawing. While the site runs locally this is read on every refresh.
 */
export async function covers(p: Project): Promise<{ hero: Picture; card: Picture; hover?: Picture }> {
  const own = { hero: newest(p.slug, "case-study-hero"), card: newest(p.slug, "project-card"), hover: newest(p.slug, "hover") };
  /* The words in p.hero describe the drawing, unless the project has none. */
  const alt = p.hero.art === "placeholder" ? p.hero.alt : `${p.name} cover`;
  const show = async (file: File | undefined): Promise<Picture> => (file ? { ...p.hero, alt, src: file.src, clear: await seeThrough(file.path) } : p.hero);
  const [hero, card, hover] = await Promise.all([show(own.hero ?? own.card), show(own.card ?? own.hero), own.hover && show(own.hover)]);
  return { hero, card, hover: hover && { ...hover, alt: "" } };
}
