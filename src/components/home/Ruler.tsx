"use client";
import { useEffect, useRef } from "react";
import s from "./Ruler.module.css";

const marks = Array.from({ length: 36 }, (_, i) => (i - 5) * 100);

/** A design tool ruler. It slides a little as the mouse moves across the page. */
export function Ruler({ end = false }: { end?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => ref.current?.style.setProperty("--shift", `${(e.clientX - innerWidth / 2) * 0.2}px`);
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return (
    <div ref={ref} className={`${s.ruler} ${end ? s.end : ""}`} aria-hidden="true">
      <div className={s.track}>{marks.map((n) => <span key={n} style={{ left: n + 500 }}>{n}</span>)}</div>
    </div>
  );
}
