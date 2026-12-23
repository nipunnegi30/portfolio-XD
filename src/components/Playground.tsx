"use client";
import { useEffect, useRef, useState } from "react";
import { board, items } from "@/content/playground";
import { Handles } from "./Frame";
import { ImageSlot } from "./ImageSlot";
import s from "./Playground.module.css";

type P = { x: number; y: number };
const home = () => Object.fromEntries(items.map((i) => [i.id, { x: i.x, y: i.y }])) as Record<string, P>;

/** Drag the board to look around, or drag an item to move it. Arrow keys do both. */
export function Playground() {
  const [pan, setPan] = useState<P>({ x: 0, y: 0 });
  const [pos, setPos] = useState(home);
  const [order, setOrder] = useState<string[]>(() => items.map((i) => i.id));
  const [selected, setSelected] = useState<string | null>(null);
  const view = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string | null; px: number; py: number; from: P } | null>(null);

  const clampPan = (p: P): P => {
    const v = view.current;
    if (!v) return p;
    const lim = (n: number, size: number, full: number) => Math.min(0, Math.max(Math.min(0, size - full), n));
    return { x: lim(p.x, v.clientWidth, board.w), y: lim(p.y, v.clientHeight, board.h) };
  };
  const raise = (id: string) => { setSelected(id); setOrder((o) => [...o.filter((x) => x !== id), id]); };
  const move = (id: string, p: P) => setPos((all) => ({ ...all, [id]: { x: Math.min(board.w - 60, Math.max(-60, p.x)), y: Math.min(board.h - 60, Math.max(-20, p.y)) } }));

  function down(e: React.PointerEvent, id: string | null) {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    if (id) raise(id); else setSelected(null);
    drag.current = { id, px: e.clientX, py: e.clientY, from: id ? pos[id] : pan };
  }
  function moved(e: React.PointerEvent) {
    const d = drag.current;
    if (!d) return;
    const to = { x: d.from.x + e.clientX - d.px, y: d.from.y + e.clientY - d.py };
    if (d.id) move(d.id, to); else setPan(clampPan(to));
  }
  const up = () => { drag.current = null; };
  const arrows: Record<string, P> = { ArrowLeft: { x: -20, y: 0 }, ArrowRight: { x: 20, y: 0 }, ArrowUp: { x: 0, y: -20 }, ArrowDown: { x: 0, y: 20 } };

  // The wheel pans too. It has to be a manual listener so the page itself does not scroll.
  useEffect(() => {
    const v = view.current;
    if (!v) return;
    const wheel = (e: WheelEvent) => { if (e.ctrlKey) return; e.preventDefault(); setPan((p) => clampPan({ x: p.x - e.deltaX, y: p.y - e.deltaY })); };
    v.addEventListener("wheel", wheel, { passive: false });
    return () => v.removeEventListener("wheel", wheel);
  }, []);

  return (
    <div ref={view} className={s.view} tabIndex={0} role="group" aria-label="Playground board. Use arrow keys to look around."
      onPointerDown={(e) => down(e, null)} onPointerMove={moved} onPointerUp={up} onPointerCancel={up}
      onKeyDown={(e) => { const a = arrows[e.key]; if (a) { e.preventDefault(); setPan((p) => clampPan({ x: p.x - a.x * 3, y: p.y - a.y * 3 })); } }}>
      <div className={s.board} style={{ width: board.w, height: board.h, transform: `translate(${pan.x}px, ${pan.y}px)` }}>
        {items.map((it) => (
          <div key={it.id} className={`${s.item} ${it.kind === "note" ? s.note : ""}`} data-accent={it.accent} data-on={selected === it.id || undefined}
            tabIndex={0} role="group" aria-label={`${it.kind === "note" ? it.text : it.picture.alt}. Use arrow keys to move it.`}
            style={{ left: pos[it.id].x, top: pos[it.id].y, zIndex: order.indexOf(it.id) + 1, rotate: `${it.tilt}deg`, ...(it.kind === "picture" ? { width: it.w, height: it.h } : {}) }}
            onPointerDown={(e) => down(e, it.id)} onPointerMove={moved} onPointerUp={up} onPointerCancel={up} onFocus={() => setSelected(it.id)}
            onKeyDown={(e) => { const a = arrows[e.key]; if (a) { e.preventDefault(); e.stopPropagation(); move(it.id, { x: pos[it.id].x + a.x, y: pos[it.id].y + a.y }); } }}>
            {it.kind === "note" ? <p className="hand">{it.text}</p> : <span className={s.pic}><ImageSlot picture={it.picture} sizes="480px" /></span>}
            {selected === it.id && <Handles />}
          </div>
        ))}
      </div>
      <button type="button" className={`btn ${s.reset}`} onPointerDown={(e) => e.stopPropagation()} onClick={() => { setPos(home()); setPan({ x: 0, y: 0 }); setSelected(null); }}>Tidy up</button>
    </div>
  );
}
