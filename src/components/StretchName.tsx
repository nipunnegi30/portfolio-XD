"use client";
import { useEffect, useRef, useState } from "react";
import f from "./Frame.module.css";
import s from "./StretchName.module.css";

const MIN = 300, MAX = 900, START = 420;

/**
 * The name sits in a selection frame. Dragging the right edge changes the width axis of the
 * Flux variable font, so the letters themselves get wider. Arrow keys do the same.
 */
export function StretchName({ name }: { name: string }) {
  const [w, setW] = useState(START);
  const [limit, setLimit] = useState(MAX);
  const [touched, setTouched] = useState(false);
  const [dragging, setDragging] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const scale = useRef(1); // axis units per pixel
  const drag = useRef<{ x: number; w: number } | null>(null);

  // Work out how wide the letters may get before the frame would leave the page.
  useEffect(() => {
    const el = box.current, p = probe.current;
    if (!el || !p) return;
    const measure = () => {
      const at = (v: number) => { p.style.fontVariationSettings = `"wdth" ${v}`; return p.getBoundingClientRect().width; };
      const a = at(MIN), b = at(MAX);
      if (b <= a) return;
      const pad = parseFloat(getComputedStyle(el).getPropertyValue("--pad")) * 2 + 4;
      scale.current = (MAX - MIN) / (b - a);
      const max = Math.min(MAX, Math.max(MIN, Math.floor(MIN + (el.clientWidth - pad - a) * scale.current)));
      setLimit(max);
      setW((v) => Math.min(v, max));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts.ready.then(measure);
    return () => ro.disconnect();
  }, [name]);

  const set = (v: number) => { setTouched(true); setW(Math.round(Math.min(limit, Math.max(MIN, v)))); };

  return (
    <div className={s.box} ref={box}>
      <div className={`${f.frame} ${s.frame}`} data-dragging={dragging || undefined}>
        <span className={`mono ${f.label}`} aria-hidden="true">Width {w}</span>
        <h1 className={`display ${s.name}`} style={{ fontVariationSettings: `"wdth" ${w}` }}>
          {name.split(" ").map((part, i) => <span key={i}>{part}{" "}</span>)}
        </h1>
        <span className={f.handles} aria-hidden="true"><i /><i /><i /><i /></span>
        <span
          className={s.grip} role="slider" tabIndex={0} aria-label="Letter width" aria-orientation="horizontal"
          aria-valuemin={MIN} aria-valuemax={limit} aria-valuenow={w}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = { x: e.clientX, w }; setDragging(true); }}
          onPointerMove={(e) => { if (drag.current) set(drag.current.w + (e.clientX - drag.current.x) * scale.current); }}
          onPointerUp={() => { drag.current = null; setDragging(false); }}
          onPointerCancel={() => { drag.current = null; setDragging(false); }}
          onKeyDown={(e) => {
            const to = e.key === "ArrowRight" || e.key === "ArrowUp" ? w + 20 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? w - 20 : e.key === "Home" ? MIN : e.key === "End" ? limit : null;
            if (to !== null) { e.preventDefault(); set(to); }
          }}
        />
        <span className={`hand ${s.hint}`} data-gone={touched || undefined} aria-hidden="true">
          <svg width="46" height="40" viewBox="0 0 46 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M44 36C26 36 12 26 8 6M2 14 8 4l9 7" /></svg>
          pull me
        </span>
      </div>
      <span className={s.clip} aria-hidden="true"><span ref={probe} className={`display ${s.name} ${s.probe}`}>{name.split(" ").map((part, i) => <span key={i}>{part}{" "}</span>)}</span></span>
    </div>
  );
}
