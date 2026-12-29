"use client";
import { useEffect, useRef } from "react";
import s from "./Cursor.module.css";

/**
 * The name tag that follows the mouse, like a visitor in a shared file. The triangular pointer itself is a normal
 * CSS cursor (--pointer in globals.css), so it never lags. data-cursor-label renames the tag. Mouse only.
 */
export function Cursor({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, last = 0, seen = false;
    const step = (t: number) => {
      // The same speed on every screen, whatever its refresh rate.
      const k = 1 - Math.exp(-Math.min(50, Math.max(1, t - last)) / 45);
      last = t;
      x += (tx - x) * k; y += (ty - y) * k;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(step) : 0;
    };
    const tag = el.querySelector("span")!;
    const look = () => {
      const name = document.elementFromPoint(tx, ty)?.closest<HTMLElement>("[data-cursor-label]")?.dataset.cursorLabel;
      el.toggleAttribute("data-named", !!name);
      if (tag.textContent !== (name ?? label)) tag.textContent = name ?? label;
    };
    const press = () => el.toggleAttribute("data-press", true);
    const release = () => el.toggleAttribute("data-press", false);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!seen) { x = tx; y = ty; seen = true; }
      el.setAttribute("data-on", "");
      el.toggleAttribute("data-flip", tx > innerWidth - 100);
      look();
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
    };
    const scroll = () => { if (seen) look(); };
    const leave = () => { el.removeAttribute("data-on"); seen = false; };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("pointerdown", press);
    addEventListener("pointerup", release);
    addEventListener("pointercancel", release);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
      removeEventListener("pointerdown", press);
      removeEventListener("pointerup", release);
      removeEventListener("pointercancel", release);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [label]);
  return <div ref={ref} className={s.cursor} aria-hidden="true"><span className={`mono ${s.label}`}>{label}</span></div>;
}
