"use client";
import { useEffect, useRef } from "react";
import { star } from "./geometry";
import s from "./stickers.module.css";

/** The smiling sun. It looks at the pointer, and grins when the pointer reaches it. */
export function Mascot() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const look = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      const reach = Math.min(1, Math.hypot(x, y) / 300) / (Math.hypot(x, y) || 1);
      el.style.setProperty("--ex", (x * reach * 7).toFixed(2));
      el.style.setProperty("--ey", (y * reach * 6).toFixed(2));
    };
    addEventListener("pointermove", look, { passive: true });
    return () => removeEventListener("pointermove", look);
  }, []);
  return (
    <svg ref={ref} viewBox="0 0 100 100" className={s.mascot} aria-hidden="true" focusable="false">
      <path className={s.rim} d={star(20, [49, 40])} fill="var(--yellow)" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="var(--ink)" strokeWidth="2" />
      <g className={s.look}>
        <g className={s.eyes} fill="var(--ink)"><ellipse cx="42" cy="42" rx="4" ry="7.5" /><ellipse cx="58" cy="42" rx="4" ry="7.5" /></g>
        <path d="M34 57c4 9 9 12 16 12s12-3 16-12" fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
        <path className={s.open} d="M34 57h32c-3 10-9 14-16 14s-13-4-16-14z" fill="var(--ink)" stroke="var(--ink)" strokeWidth="2.6" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
