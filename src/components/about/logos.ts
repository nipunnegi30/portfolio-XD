import { readdirSync, statSync } from "node:fs";
import path from "node:path";
import type { Picture } from "@/components/ImageSlot";
import type { Job } from "@/content/about";

const FOLDER = "company-logos";
const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

/**
 * Server only. The logo of a company, from public/company-logos: the newest picture with job.logo in its name. Without one, the drawing.
 * While the site runs locally this is read on every refresh.
 */
export function logoOf(job: Job): Picture {
  const folder = path.join(process.cwd(), "public", FOLDER);
  let names: string[] = [];
  try { names = readdirSync(folder); } catch { /* No folder, no logos. */ }
  const [file] = names
    .filter((n) => /\.(avif|gif|jpe?g|png|svg|webp)$/i.test(n) && !n.startsWith(".") && plain(n).includes(plain(job.logo)))
    .map((name) => ({ name, saved: statSync(path.join(folder, name)).mtimeMs }))
    .sort((a, b) => b.saved - a.saved);
  return file
    ? { alt: `${job.place} logo`, art: "mark", whole: true, src: `/${FOLDER}/${encodeURIComponent(file.name)}?v=${Math.round(file.saved)}` }
    : { alt: `Placeholder for the ${job.place} logo`, art: "mark" };
}
