"use client";
import { useEffect, useRef, useState } from "react";
import { preloader as text } from "@/content/preloader";
import { Handles } from "../Frame";
import s from "./Preloader.module.css";

type Box = { x: number; y: number; w: number; h: number };
const colours = ["blue", "yellow", "green", "pink"];

/**
 * The loading screen: a number that fills up from 0 to 100, on a sheet that then lifts like a curtain.
 * It only shows on someone's first visit and when a page is refreshed, and it always opens onto the page's top. The script in layout.tsx decides that before
 * the first paint and sets data-loading on <html>. All of the motion is CSS, so it plays and lifts even if this file
 * never arrives. This adds the skipping, holds the page still, and clears up.
 *
 * It is also a small canvas: guides follow the mouse, dragging draws a frame, and the number can be moved by dragging or with the arrow keys.
 */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [place, setPlace] = useState({ x: 0, y: 0 });
  /** What has the handles: the number, or the frame drawn last. */
  const [numberPicked, pickNumber] = useState(true);

  useEffect(() => {
    const root = document.documentElement, el = ref.current!;
    if (!root.dataset.loading) return;
    const over = new AbortController(), { signal } = over;
    const [under, sheet] = el.querySelectorAll<HTMLElement>("[data-sheet]");
    const button = el.querySelector("button")!;

    // Nothing behind the sheet can be clicked, tabbed to or read out until it has lifted.
    const behind = [...document.body.children].filter((c): c is HTMLElement => c instanceof HTMLElement && c !== el);
    behind.forEach((c) => { c.inert = true; });
    const finish = () => { over.abort(); behind.forEach((c) => { c.inert = false; }); delete root.dataset.loading; };

    // Skipping moves every animation on to the moment the sheet starts to lift.
    const skip = () => {
      const start = Number(sheet.getAnimations()[0]?.effect?.getTiming().delay ?? 0);
      root.dataset.loading = "on";
      el.getAnimations({ subtree: true }).forEach((a) => { if (Number(a.currentTime) < start) a.currentTime = start; });
    };
    button.addEventListener("click", skip, { signal });
    const arrows: Record<string, [number, number]> = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] };
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") return skip();
      if (e.altKey) return;
      const step = arrows[e.key];
      if (step) { pickNumber(true); setPlace((p) => ({ x: p.x + step[0], y: p.y + step[1] })); }
      if (step || (e.target !== button && /^( |Page.*|Home|End)$/.test(e.key))) e.preventDefault();
    }, { signal });
    addEventListener("wheel", (e) => { if (!e.ctrlKey) e.preventDefault(); }, { signal, passive: false });
    addEventListener("touchmove", (e) => { if (e.touches.length < 2) e.preventDefault(); }, { signal, passive: false });

    // The tag on the mouse says where it is, "Move" over the number, or how big the frame is. It is set first (capture), so the tag is never one step behind.
    const number = el.querySelector<HTMLElement>("[data-number]")!;
    let from: { x: number; y: number; moving: boolean } | undefined, last = { x: 0, y: 0 };
    sheet.addEventListener("pointerdown", (e) => {
      const at = e.target as Element;
      if (e.button || from || at.closest("button")) return;
      last = { x: e.clientX, y: e.clientY };
      from = { ...last, moving: !!at.closest("[data-number]") };
      pickNumber(from.moving);
      if (!from.moving) setBoxes((b) => [...b, { ...last, w: 0, h: 0 }]);
    }, { signal });
    addEventListener("pointermove", (e) => {
      if (!e.isPrimary) return;
      const x = e.clientX, y = e.clientY;
      if (e.pointerType === "mouse") { sheet.style.setProperty("--x", `${x}px`); sheet.style.setProperty("--y", `${y}px`); sheet.dataset.guides = ""; }
      sheet.dataset.cursorLabel = `${Math.round(x)}, ${Math.round(y)}`;
      if (from?.moving) {
        const dx = x - last.x, dy = y - last.y;
        setPlace((p) => ({ x: p.x + dx, y: p.y + dy }));
      } else if (from) {
        const box = { x: Math.min(x, from.x), y: Math.min(y, from.y), w: Math.abs(x - from.x), h: Math.abs(y - from.y) };
        sheet.dataset.cursorLabel = number.dataset.cursorLabel = `${Math.round(box.w)} x ${Math.round(box.h)}`;
        setBoxes((b) => [...b.slice(0, -1), box]);
      }
      last = { x, y };
    }, { signal, capture: true });
    const drop = (e: PointerEvent) => {
      if (!e.isPrimary || !from) return;
      // A click is not a frame.
      if (!from.moving && Math.hypot(last.x - from.x, last.y - from.y) < 8) { setBoxes((b) => b.slice(0, -1)); pickNumber(true); }
      from = undefined;
      number.dataset.cursorLabel = text.move;
    };
    addEventListener("pointerup", drop, { signal });
    addEventListener("pointercancel", drop, { signal });

    // The coloured sheet is the last thing to leave. On a slow connection it may have left already.
    under.addEventListener("animationend", (e) => { if (e.target === under) finish(); }, { signal });
    const end = under.getAnimations()[0];
    if (!end || end.playState === "finished") finish();
    return () => over.abort();
  }, []);

  return (
    <div ref={ref} className={s.preloader} data-accent="blue">
      <div className={s.under} data-sheet />
      <div className={s.sheet} data-sheet>
        <div className={s.grid} />
        <div className={s.guides} aria-hidden="true" />
        {boxes.map((b, i) => (
          <div key={i} className={s.box} data-accent={colours[i % colours.length]} style={{ left: b.x, top: b.y, width: b.w, height: b.h }} aria-hidden="true">
            {!numberPicked && i === boxes.length - 1 && <Handles />}
          </div>
        ))}
        <p className={s.hint} aria-hidden="true">{text.hint}</p>
        <div className={s.content}>
          <div className={s.object} style={{ translate: `${place.x}px ${place.y}px` }} data-number data-cursor-label={text.move} aria-hidden="true">
            <p className={s.number}><span className={s.empty} /><span className={s.full} /></p>
            {numberPicked && <div className={s.picked}><Handles /></div>}
          </div>
          <div className={s.foot}>
            <p className={s.word}><span>{text.loading}</span><span aria-hidden="true">{text.almost}</span></p>
            <p>{text.label}</p>
            <button type="button" className={s.skip} aria-label={text.skipLabel} aria-keyshortcuts="Escape">{text.skip}<kbd>{text.skipKey}</kbd></button>
          </div>
        </div>
      </div>
    </div>
  );
}
