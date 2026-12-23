"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Accent } from "@/content/projects/types";
import { Handles } from "./Frame";
import { Icon } from "./Icon";
import { ImageSlot, type Picture } from "./ImageSlot";
import s from "./ProjectsExplorer.module.css";

export type ProjectCardData = { slug: string; name: string; summary: string; accent: Accent; year: string; domain: string; role: string; hero: Picture };

/** A layers panel beside a canvas of artboards. Scrolling selects a layer; choosing a layer scrolls to it. */
export function ProjectsExplorer({ projects }: { projects: ProjectCardData[] }) {
  const [active, setActive] = useState(projects[0]?.slug);
  const canvas = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive((e.target as HTMLElement).id); }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    canvas.current?.querySelectorAll("li[id]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <div className={s.grid}>
      <nav aria-label="Projects on this page" className={s.panel}>
        <p className={s.panelHead}>Layers</p>
        <ul>
          {projects.map((p) => (
            <li key={p.slug} data-accent={p.accent}>
              <a href={`#${p.slug}`} aria-current={active === p.slug ? "true" : undefined}>
                <Icon name="frame" size={16} /><span>{p.name}</span><span className={s.year}>{p.year}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ol className={s.canvas} ref={canvas}>
        {projects.map((p, i) => (
          <li key={p.slug} id={p.slug} data-accent={p.accent} data-active={active === p.slug || undefined}>
            <Link href={`/projects/${p.slug}`} className={s.board}>
              <span className={`mono ${s.label}`} aria-hidden="true">{p.name}</span>
              <span className={s.pic}><ImageSlot picture={p.hero} sizes="(max-width: 809px) 100vw, 900px" priority={i === 0} /></span>
              <span className={s.text}>
                <span><h2 className="title">{p.name}</h2><span className="lead">{p.summary}</span></span>
                <span className={s.meta}><span>{p.domain}</span><span>{p.role}</span><span className={s.go}>Read the case study<Icon name="right" size={16} /></span></span>
              </span>
              <Handles />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
