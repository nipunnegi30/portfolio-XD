"use client";
import { useRef } from "react";
import s from "./Letters.module.css";

const REST = 300, STRETCH = 260;

/**
 * A heading in Flux whose letters widen around the pointer, using the font's own width axis.
 * Flux has no apostrophe, so that one is drawn. Screen readers get the plain text once. Pass an array to break it into lines.
 */
export function Letters({ text, now = false }: { text: string | readonly string[]; now?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const spots = useRef<{ el: HTMLElement; x: number; y: number; h: number }[]>([]);
  const lines = typeof text === "string" ? [text] : text;
  let count = 0;

  // Positions are read once per visit. Reading them while the letters change would make them jitter.
  const enter = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    spots.current = [...ref.current!.querySelectorAll<HTMLElement>("b")].map((el) => {
      const r = el.getBoundingClientRect();
      return { el, x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height };
    });
  };
  const move = (e: React.PointerEvent) => spots.current.forEach(({ el, x, y, h }) => {
    const near = Math.max(0, 1 - Math.hypot(e.clientX - x, e.clientY - y) / (h * 1.5));
    el.style.fontVariationSettings = `"wdth" ${Math.round(REST + STRETCH * near * near * (3 - 2 * near))}`;
  });
  const leave = () => { spots.current.forEach(({ el }) => { el.style.fontVariationSettings = ""; }); spots.current = []; };

  return (
    <>
      <span className="sr">{lines.join(" ")}</span>
      <span ref={ref} aria-hidden="true" className={s.letters} data-in="letters" data-state={now ? "go" : undefined} onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>
        {lines.map((line, l) => (
          <span key={l} className={lines.length > 1 ? s.line : undefined}>
            {line.split(" ").map((word, w) => (
              <span key={w}>{w > 0 && " "}<span className={s.word}>{[...word].map((c, i) => <b key={i} className={c === "'" ? s.apostrophe : undefined} style={{ "--i": count++ } as React.CSSProperties}>{c === "'" ? "" : c}</b>)}</span></span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
