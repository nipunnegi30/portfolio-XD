"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { flushSync } from "react-dom";
import s from "./PageTurn.module.css";

/** A page of the site, and the colour of the sheet that leads to it. */
export type Stop = { path: string; accent: string };

/**
 * The two halves of one stroke. The sheet gathers speed on its way in and comes to rest on its way out, and both curves are equally steep
 * where they meet, so it never brakes in the middle. While it covers the screen nothing on it moves, so a pause there cannot be seen.
 */
const IN = "cubic-bezier(0.5, 0, 0.75, 0.5)", OUT = "cubic-bezier(0.25, 0.5, 0.3, 1)", TIME = 620, LAG = 90;
const plain = (path: string) => path.replace(/(.)\/$/, "$1");
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

/**
 * Changing page: a sheet in the colour of the next page sweeps over the old page and off the new one, in one movement.
 * The stops are in the order of the navigation bar. Going to a later one, the sheet moves from right to left; to an earlier one, from left to right.
 * The bar stays on top. With reduced motion, and for links that lead elsewhere, nothing here happens and the link just works.
 */
export function PageTurn({ stops }: { stops: Stop[] }) {
  const path = plain(usePathname()), router = useRouter();
  const [stop, setStop] = useState<Stop>();
  const layer = useRef<HTMLDivElement>(null);
  /** The page on screen, and what to call when another one has taken its place. */
  const shown = useRef(path), arrive = useRef<(() => void) | undefined>(undefined);
  useEffect(() => { shown.current = path; arrive.current?.(); }, [path]);

  const place = (p: string) => stops.findIndex((v) => v.path === p);

  /** "go" opens the page once the old one is covered. Without it the page is changing already (the back button), and a copy of the old one stands in. */
  const turn = async (to: string, go?: () => void) => {
    const root = document.documentElement, way = place(to) < place(shown.current) ? -1 : 1;
    const arrived = new Promise<void>((done) => { arrive.current = done; });
    flushSync(() => setStop(stops[place(to)]));
    const [copy, ...sheets] = [...layer.current!.children] as HTMLElement[];
    const move = (el: Element, from: number, end: number, options: KeyframeAnimationOptions) => el.animate(
      { transform: [`translate3d(${from}%, 0, 0)`, `translate3d(${end}%, 0, 0)`] }, { duration: TIME, fill: "both", ...options }).finished;
    // The grid on a sheet moves the other way by the same amount, so on screen it stands still, in line with the grid of the page.
    const slide = (from: number, end: number, first: number, easing: string) => Promise.all(sheets.flatMap((el, i) =>
      [el, ...el.children].map((v) => move(v, v === el ? from : -from, v === el ? end : -end, { easing, delay: i === first ? 0 : LAG }))));
    if (!go) {
      copyPage(copy);
      root.dataset.turning = "";
    }
    try {
      await slide(way * 101, 0, 0, IN);
      root.dataset.turning = "";
      go?.();
      // A slow page keeps the sheet a little longer, but never for good.
      await Promise.race([arrived, wait(8000)]);
      copy.replaceChildren();
      copy.style.display = "none";
      await settle();
      const out = slide(0, way * -101, 1, OUT);
      // The entrances on the new page start once there is something of it to see, and not in the frame where the sheet sets off.
      await wait(120);
      delete root.dataset.turning;
      await out;
    } finally {
      delete root.dataset.turning;
      arrive.current = undefined;
      setStop(undefined);
    }
  };

  const calm = () => document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const click = useEffectEvent((e: MouseEvent) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.hasAttribute("download")) return;
    const to = plain(a.pathname);
    if (a.origin !== location.origin || to === shown.current || place(to) < 0 || calm()) return;
    // Heard before the link itself, which then leaves the click alone.
    e.preventDefault();
    if (!arrive.current) turn(to, () => router.push(a.pathname + a.search + a.hash));
  });
  const back = useEffectEvent((e: PopStateEvent) => {
    const to = plain(location.pathname);
    // Some browsers slide the page themselves when you swipe back.
    if (e.hasUAVisualTransition || arrive.current || to === shown.current || place(to) < 0 || calm()) return;
    turn(to);
  });
  useEffect(() => {
    const onClick = (e: MouseEvent) => click(e), onBack = (e: PopStateEvent) => back(e);
    addEventListener("click", onClick, { capture: true });
    addEventListener("popstate", onBack, { capture: true });
    return () => { removeEventListener("click", onClick, { capture: true }); removeEventListener("popstate", onBack, { capture: true }); };
  }, []);

  return stop && (
    <div ref={layer} className={s.layer} data-accent={stop.accent} aria-hidden="true">
      <div className={s.copy} inert />
      <div className={s.lead} />
      <div className={s.sheet}><div className={s.still} /></div>
    </div>
  );
}

/** Waits until the new page is drawn and its first pictures can be shown, so none of that work happens while the sheet moves. */
async function settle() {
  const near = [...document.querySelectorAll<HTMLImageElement>("body > main img")].filter((img) => { const r = img.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; });
  await Promise.race([Promise.allSettled(near.map((img) => img.decode())), wait(300)]);
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
}

/** Puts a still copy of the page, as it is on screen now, into el. */
function copyPage(el: HTMLElement) {
  el.style.backgroundPositionY = `${-scrollY}px`;
  document.querySelectorAll<HTMLElement>("body > main, body > footer").forEach((part) => {
    const r = part.getBoundingClientRect(), twin = part.cloneNode(true) as HTMLElement;
    Object.assign(twin.style, { position: "absolute", top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, height: `${r.height}px`, margin: "0" });
    twin.querySelectorAll("img").forEach((img) => { img.loading = "eager"; img.decoding = "sync"; });
    el.append(twin);
  });
}
