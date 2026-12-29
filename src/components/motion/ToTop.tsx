"use client";
import { useEffect } from "react";

/** Starts and ends gently, so it reads as one movement. */
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/**
 * A link to the page you are already on, in the navigation or the footer, glides back to the top. The line that shows how far
 * down you are runs back with it. Links with a # or that open a new tab are left alone. The playground has no top: it hears
 * "to-top" and moves the board back to where a visit starts.
 */
export function ToTop() {
  useEffect(() => {
    let frame = 0;
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const glide = () => {
      stop();
      const from = scrollY;
      if (from < 1) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return scrollTo({ top: 0, behavior: "instant" });
      const time = Math.min(1300, 500 + from * 0.15), start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / time));
        scrollTo({ top: from * (1 - ease(t)), behavior: "instant" });
        frame = t < 1 ? requestAnimationFrame(step) : 0;
      };
      frame = requestAnimationFrame(step);
    };
    // Heard before the link itself, which then leaves the click alone.
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank") return;
      if (a.origin !== location.origin || a.pathname !== location.pathname || a.hash) return;
      e.preventDefault();
      glide();
      dispatchEvent(new Event("to-top"));
    };
    addEventListener("click", click, { capture: true });
    // Anyone who scrolls, taps or presses a key takes over.
    const takeOver = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    takeOver.forEach((name) => addEventListener(name, stop, { passive: true }));
    return () => { stop(); removeEventListener("click", click, { capture: true }); takeOver.forEach((name) => removeEventListener(name, stop)); };
  }, []);
  return null;
}
