"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Plays an entrance once, when something below the fold scrolls into view. Mark it with data-in:
 *   "pop"      a sticker being pressed on
 *   "marquee"  an area being selected, corner to corner
 *   "letters"  a heading standing up letter by letter (set by Letters.tsx)
 *   "write"    pen strokes and lines drawing themselves
 * --i on the element delays it, for groups. Without JavaScript, or with reduced motion, everything is simply there.
 */
export function Arrivals() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let waiting = [...document.querySelectorAll<HTMLElement>("[data-in]")].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.96);
    waiting.forEach((el) => { el.dataset.state = "wait"; });
    let frame = 0;
    // Positions, not an IntersectionObserver: that one cannot see things inside an area that is still closed.
    const look = () => {
      frame = 0;
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const spots = waiting.map((el) => el.getBoundingClientRect());
      waiting = waiting.filter((el, i) => {
        if (spots[i].bottom < 0) delete el.dataset.state; // Scrolled past already, so it is simply there.
        else if (end || spots[i].top < innerHeight * 0.93) el.dataset.state = "go";
        else return true;
        return false;
      });
    };
    const queue = () => { if (waiting.length) frame ||= requestAnimationFrame(look); };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    // Clear the state afterwards, so the entrance never gets in the way of a hover effect.
    const done = (e: AnimationEvent) => {
      const el = e.target as HTMLElement;
      if (el.dataset?.state === "go" && el.dataset.in !== "letters" && el.dataset.in !== "write") delete el.dataset.state;
    };
    document.addEventListener("animationend", done);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", queue); removeEventListener("resize", queue); document.removeEventListener("animationend", done); waiting.forEach((el) => { delete el.dataset.state; }); };
  }, [path]);

  // Anything marked data-magnet leans towards the pointer while it is over it.
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let held: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-magnet]") ?? null;
      if (held && held !== el) { held.style.removeProperty("--mx"); held.style.removeProperty("--my"); }
      held = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const pull = (v: number) => `${Math.max(-14, Math.min(14, v * 0.18)).toFixed(1)}px`;
      el.style.setProperty("--mx", pull(e.clientX - r.left - r.width / 2));
      el.style.setProperty("--my", pull(e.clientY - r.top - r.height / 2));
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
