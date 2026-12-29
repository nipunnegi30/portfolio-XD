"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Handles } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { ImageSlot } from "@/components/ImageSlot";
import type { Featured } from "@/content/home";
import s from "./ProjectStack.module.css";

/** Project folders that pile up as you scroll. The tabs stay visible, and a covered folder fades back. */
export function ProjectStack({ items, linkLabel, fileLabel }: { items: Featured[]; linkLabel: string; fileLabel: string }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = [...el.children] as HTMLElement[];
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        const covered = next ? 1 - (next.getBoundingClientRect().top - card.getBoundingClientRect().top) / card.offsetHeight : 0;
        card.style.setProperty("--fade", String(1 - Math.min(1, Math.max(0, covered)) * 0.7));
      });
    };
    const queue = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); };
  }, []);

  // A covered folder still counts as "in view" for the browser, so bring it to the front when a link in it gets focus.
  const reveal = (e: React.FocusEvent<HTMLElement>, i: number) => {
    const el = list.current;
    if (!el || !e.target.matches(":focus-visible")) return;
    const card = el.children[i] as HTMLElement;
    if (getComputedStyle(card).position !== "sticky") return;
    const top = el.getBoundingClientRect().top + scrollY + i * card.offsetHeight - parseFloat(getComputedStyle(card).top);
    scrollTo({ top, behavior: "instant" });
  };

  return (
    <ol ref={list} className={s.stack} style={{ "--n": items.length } as React.CSSProperties}>
      {items.map((p, i) => (
        <li key={i} className={s.card} data-accent={p.tone === "ink" ? undefined : p.tone} data-ink={p.tone === "ink" || undefined} onFocus={(e) => reveal(e, i)}>
          <div className={s.tab} style={{ "--i": i } as React.CSSProperties}>
            <svg viewBox="0 0 500 71" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 71c10 0 17-5 24-12L73 4q4-4 9-4h336q5 0 9 4l49 55c7 7 14 12 24 12z" fill="currentColor" />
            </svg>
            <span className="mono"><Icon name="folder" size={16} /><b>Project </b>{String(i + 1).padStart(2, "0")}</span>
          </div>
          <article className={s.body} data-play>
            <div className={s.text}>
              <p className={`mono ${s.date}`}>{p.date}</p>
              <h3 className="h3">{p.title}</h3>
              <p className={s.summary}>{p.summary}</p>
              <Link href={p.slug ? `/projects/${p.slug}` : "/projects"} className={`mono ${s.link}`} aria-label={`${linkLabel} ${i + 1}: ${p.title}`}>
                {linkLabel}<Icon name="out" size={16} />
              </Link>
              <ul className={`mono ${s.tags}`}>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className={s.picture} data-clear={p.picture.clear || undefined}>
              <ImageSlot picture={p.picture} sizes="(max-width: 809px) 100vw, 642px" />
              <span className={`mono ${s.file}`} aria-hidden="true"><i>jpg</i>{fileLabel}</span>
              <Handles />
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
