import Link from "next/link";
import type { Project } from "@/content/projects/types";
import { Handles } from "./Frame";
import { Icon } from "./Icon";
import { ImageSlot } from "./ImageSlot";
import { covers } from "./projectFiles";
import s from "./ProjectTriangle.module.css";

/**
 * Two projects side by side and the third centred below, joined by lines like the ones between screens in a prototype.
 * With an even number of projects it is a plain grid of two.
 */
export async function ProjectTriangle({ projects, tagLabel, openLabel, linkLabel }: { projects: Project[]; /** For the tag above each card: "Project 1". */ tagLabel: string; openLabel: string; linkLabel: string }) {
  const pictures = await Promise.all(projects.map(covers));
  return (
    <ol className={s.grid}>
      {projects.map((p, i) => {
        const { card, hover } = pictures[i];
        const sizes = "(max-width: 809px) 100vw, 620px";
        return (
        <li key={p.slug} data-accent={p.accent}>
          <span className={s.wire} aria-hidden="true" data-in="write" />
          <Link href={`/projects/${p.slug}`} className={s.card} data-play data-in="marquee" data-cursor-label={openLabel}>
            <span className={`mono ${s.label}`} aria-hidden="true">{tagLabel} {i + 1}</span>
            <span className={s.pic} data-clear={card.clear || undefined}>
              <span><ImageSlot picture={card} sizes={sizes} priority={i < 2} /></span>
              {hover && <span className={s.swap}><ImageSlot picture={hover} sizes={sizes} early /></span>}
            </span>
            <span className={s.text}>
              <h2 className={s.name}>{p.name}</h2>
              <span className={s.summary}>{p.summary}</span>
              <span className={`mono ${s.meta}`}><span>{p.tag ?? p.domain}</span><span>{p.year}</span></span>
              <span className={`mono ${s.go}`}>{linkLabel}<Icon name="right" size={16} /></span>
            </span>
            <Handles />
          </Link>
        </li>
        );
      })}
    </ol>
  );
}
