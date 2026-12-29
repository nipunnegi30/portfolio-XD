"use client";
import { memo, useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { Handles } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { Doodle } from "@/components/stickers/Doodle";
import { board, playground } from "@/content/playground";
import { arrange as arrangeFiles, noteAccent, type Item, type Media } from "./arrange";
import { MediaView } from "./MediaView";
import { Rulers } from "./Rulers";
import { Viewer } from "./Viewer";
import s from "./Playground.module.css";

type P = { x: number; y: number };
/** Where the board sits in the window, and how large it is drawn. */
type Camera = P & { z: number };
type Places = Record<string, P>;
type Size = { w: number; h: number };

/** The rulers are 32 wide (--ruler in the CSS). A visit starts a little after them, so the first 0 on each is readable. */
const RULER = 32, EDGE = 48, SPARE = 64;
const MAX = 2;
/** Zoomed out as far as it goes, all cards are in the window. A tall phone stops earlier, or it would show mostly empty grid. */
const least = (v: Size) => {
  const w = v.w - RULER, h = v.h - RULER;
  return Math.min(0.8, Math.max(Math.min((w - SPARE) / board.w, (h - SPARE) / board.h), w / (board.w * 1.35), h / (board.h * 1.35)));
};
const limit = (z: number, v: Size) => Math.min(MAX, Math.max(least(v), z));
/** As far as anyone can look: the board, and the grid around it that fills the window when zoomed out. That is why no edge is ever in sight. */
const area = (v: Size) => {
  const z = least(v), w = Math.max(board.w + SPARE, (v.w - RULER) / z), h = Math.max(board.h + SPARE, (v.h - RULER) / z);
  return { x: (board.w - w) / 2, y: (board.h - h) / 2, w, h };
};
/** Keeps the window inside that area. */
const inside = (c: Camera, v: Size): Camera => {
  const a = area(v);
  const fit = (at: number, from: number, len: number, full: number) => Math.min(RULER - from * c.z, Math.max(full - (from + len) * c.z, at));
  return { z: c.z, x: fit(c.x, a.x, a.w, v.w), y: fit(c.y, a.y, a.h, v.h) };
};
/** Where a visit starts. A phone starts zoomed out a little, or it would show one card. The same number is in the CSS. */
const start = (v: Size): Camera => inside({ x: EDGE, y: EDGE, z: v.w < 810 ? 0.65 : 1 }, v);
/** Keeps an item inside the area too. */
const reachable = (p: P, size: number, v: Size): P => {
  const a = area(v);
  return { x: Math.min(a.x + a.w - size, Math.max(a.x, p.x)), y: Math.min(a.y + a.h - size, Math.max(a.y, p.y)) };
};
const ARROWS: Record<string, P> = { ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 } };
const home = (items: Item[]) => Object.fromEntries(items.map((i) => [i.id, { x: i.x, y: i.y }])) as Places;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** A card keeps its area and takes the shape of its file, within reason. */
const shape = (size: number, ratio = 1) => { const r = Math.min(1.8, Math.max(0.6, ratio)); return { w: size * Math.sqrt(r), h: size / Math.sqrt(r) }; };

const Content = memo(function Content({ it, onRatio }: { it: Item; onRatio: (id: string, ratio: number) => void }) {
  if (it.type === "sticker") return <Doodle name={it.doodle} />;
  return (
    <>
      <span className={s.media}><MediaView media={it.media} sizes="360px" onRatio={(r) => onRatio(it.id, r)} /></span>
      {it.media.kind === "video" && it.media.src && <span className={s.play} data-side={it.note}><Icon name="play" size={14} /></span>}
      <span className={`hand ${s.caption}`} data-side={it.note} data-accent={noteAccent[it.accent]}>{it.media.name}</span>
    </>
  );
});
/** Videos on the board play while they are pointed at. */
const film = (e: React.PointerEvent, play: boolean) => {
  const v = e.currentTarget.querySelector("video");
  if (!v || e.pointerType !== "mouse" || calm()) return;
  if (play) v.play().catch(() => {}); else v.pause();
};

/**
 * A board that looks endless but is not: the grid is everywhere, and moving stops a little past the cards. Every card can be moved, and Tidy up puts them all back.
 * Drag, scroll or use the arrow keys to move. Pinch, or hold Ctrl and scroll, to zoom. Click a card, or press Enter on it, to open it.
 */
export function Playground({ files }: { files: Media[] }) {
  const items = useMemo(() => arrangeFiles(files), [files]);
  const cards = useMemo(() => items.filter((i) => i.type === "card"), [items]);
  const [cam, setCam] = useState<Camera>({ x: EDGE, y: EDGE, z: 1 });
  const [pos, setPos] = useState(() => home(items));
  const [ratios, setRatios] = useState<Record<string, number>>({});
  const [open, setOpen] = useState<string | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [order, setOrder] = useState<string[]>(() => items.map((i) => i.id));
  const [selected, setSelected] = useState<string | null>(null);
  const [held, setHeld] = useState<string | null>(null);
  const [moved, setMoved] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  // The latest values, for handlers that fire faster than React draws.
  const now = useRef({ cam, pos, size: { w: 1440, h: 800 } as Size });
  const frame = useRef(0);
  const fingers = useRef(new Map<number, P>());
  const drag = useRef<{ id: string | null; start: P; from: P; last: P; speed: P; at: number; far: boolean } | null>(null);
  /** The card that was just pressed. It opens on the click that follows, so that click cannot land in the viewer and close it. */
  const tapped = useRef<string | null>(null);
  const pinch = useRef<{ gap: number; mid: P; cam: Camera } | null>(null);

  const sizes = useMemo(() => Object.fromEntries(items.map((i) => [i.id, i.size])), [items]);
  const learn = useCallback((id: string, r: number) => setRatios((all) => (all[id] === r ? all : { ...all, [id]: r })), []);
  // Files were added, renamed or removed: new cards need a place.
  const [seen, setSeen] = useState(items);
  if (seen !== items) {
    setSeen(items);
    setPos((old) => ({ ...home(items), ...Object.fromEntries(items.filter((i) => old[i.id]).map((i) => [i.id, old[i.id]])) }));
    setOrder(items.map((i) => i.id));
  }
  useEffect(() => { now.current.pos = pos; }, [pos]);
  const place = useCallback((c: Camera) => { const to = inside(c, now.current.size); now.current.cam = to; setCam(to); }, []);
  const arrange = useCallback((p: Places) => { now.current.pos = p; setPos(p); }, []);
  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  const local = (e: { clientX: number; clientY: number }): P => { const r = view.current!.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  /** Zoom while the point under the pointer stays where it is. */
  const zoomed = (c: Camera, z: number, p: P): Camera => ({ z, x: p.x - ((p.x - c.x) / c.z) * z, y: p.y - ((p.y - c.y) / c.z) * z });

  const glide = (to: Camera, places?: Places) => {
    stop();
    const from = now.current.cam, was = now.current.pos;
    const start = performance.now(), time = calm() ? 0 : 520;
    const step = (t: number) => {
      const p = time ? Math.min(1, Math.max(0, (t - start) / time)) : 1, e = 1 - (1 - p) ** 3;
      place({ x: mix(from.x, to.x, e), y: mix(from.y, to.y, e), z: mix(from.z, to.z, e) });
      if (places) arrange(Object.fromEntries(items.map(({ id }) => [id, { x: mix(was[id].x, places[id].x, e), y: mix(was[id].y, places[id].y, e) }])));
      if (p < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };
  const zoomTo = (z: number) => { const { cam: c, size: v } = now.current; glide(inside(zoomed(c, limit(z, v), { x: v.w / 2, y: v.h / 2 }), v)); };

  /** The Playground link while you are here (motion/ToTop.tsx): back to the first view. The cards stay where they were put. */
  const back = useEffectEvent(() => glide(start(now.current.size)));
  useEffect(() => {
    const go = () => back();
    addEventListener("to-top", go);
    return () => removeEventListener("to-top", go);
  }, []);

  /** Every card back where it started, and the window back to the first view. */
  const tidy = () => { glide(start(now.current.size), home(items)); setSelected(null); };
  const messy = items.some((i) => Math.hypot(pos[i.id].x - i.x, pos[i.id].y - i.y) > 1);

  /** Keyboard only: bring an item back into the window. */
  const follow = (it: Item, smooth: boolean) => {
    const { cam: c, pos: all, size: v } = now.current, p = all[it.id], len = it.size * c.z;
    const push = (at: number, len: number, full: number) => (at < 72 ? 72 - at : at + len > full - 88 ? Math.max(72 - at, full - 88 - at - len) : 0);
    const x = push(c.x + p.x * c.z, len, v.w), y = push(c.y + p.y * c.z, len, v.h);
    if (!x && !y) return;
    const to = inside({ ...c, x: c.x + x, y: c.y + y }, v);
    if (smooth) glide(to); else place(to);
  };

  function down(e: React.PointerEvent, id: string | null) {
    if (e.button !== 0) return;
    e.stopPropagation();
    stop();
    view.current!.setPointerCapture(e.pointerId);
    const p = local(e);
    fingers.current.set(e.pointerId, p);
    if (fingers.current.size === 2) {
      const [a, b] = [...fingers.current.values()];
      pinch.current = { gap: Math.hypot(a.x - b.x, a.y - b.y) || 1, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, cam: now.current.cam };
      drag.current = null;
      setHeld(null);
      return;
    }
    tapped.current = null;
    setSelected(id);
    setHeld(id);
    if (id) setOrder((o) => [...o.filter((x) => x !== id), id]);
    drag.current = { id, start: p, from: id ? now.current.pos[id] : now.current.cam, last: p, speed: { x: 0, y: 0 }, at: e.timeStamp, far: false };
  }
  function move(e: React.PointerEvent) {
    if (e.pointerType === "mouse") { const m = local(e); view.current!.style.setProperty("--mx", `${m.x}px`); view.current!.style.setProperty("--my", `${m.y}px`); }
    if (!fingers.current.has(e.pointerId)) return;
    const p = local(e);
    fingers.current.set(e.pointerId, p);
    if (drag.current && Math.hypot(p.x - drag.current.start.x, p.y - drag.current.start.y) > 5) drag.current.far = true;
    const q = pinch.current, d = drag.current;
    if (q && fingers.current.size === 2) {
      const [a, b] = [...fingers.current.values()];
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const c = zoomed(q.cam, limit(q.cam.z * (Math.hypot(a.x - b.x, a.y - b.y) / q.gap), now.current.size), q.mid);
      place({ ...c, x: c.x + mid.x - q.mid.x, y: c.y + mid.y - q.mid.y });
      setMoved(true);
    } else if (d?.id) {
      if (!d.far) return;
      const { z } = now.current.cam;
      arrange({ ...now.current.pos, [d.id]: reachable({ x: d.from.x + (p.x - d.start.x) / z, y: d.from.y + (p.y - d.start.y) / z }, sizes[d.id], now.current.size) });
    } else if (d) {
      const dt = Math.max(1, e.timeStamp - d.at);
      d.speed = { x: mix(d.speed.x, (p.x - d.last.x) / dt, 0.4), y: mix(d.speed.y, (p.y - d.last.y) / dt, 0.4) };
      d.last = p;
      d.at = e.timeStamp;
      place({ ...now.current.cam, x: d.from.x + p.x - d.start.x, y: d.from.y + p.y - d.start.y });
      if (Math.hypot(p.x - d.start.x, p.y - d.start.y) > 24) setMoved(true);
    }
  }
  function up(e: React.PointerEvent) {
    if (!fingers.current.delete(e.pointerId)) return;
    const d = drag.current;
    pinch.current = null;
    drag.current = null;
    setHeld(null);
    // Pressed and let go in the same spot: that was a click.
    if (d?.id && !d.far && e.type === "pointerup" && cards.some((c) => c.id === d.id)) tapped.current = d.id;
    // Let go while moving and the board coasts to a stop.
    if (!d || d.id || e.timeStamp - d.at > 60 || Math.hypot(d.speed.x, d.speed.y) < 0.15 || calm()) return;
    let { x, y } = d.speed, last = performance.now();
    const coast = (t: number) => {
      const dt = Math.min(40, Math.max(0, t - last));
      last = t;
      place({ ...now.current.cam, x: now.current.cam.x + x * dt, y: now.current.cam.y + y * dt });
      const drop = 0.996 ** dt;
      x *= drop; y *= drop;
      if (Math.hypot(x, y) > 0.02) frame.current = requestAnimationFrame(coast);
    };
    frame.current = requestAnimationFrame(coast);
  }

  useEffect(() => {
    const v = view.current;
    if (!v) return;
    let first = true;
    const ro = new ResizeObserver(() => {
      const box = { w: v.clientWidth, h: v.clientHeight };
      now.current.size = box;
      setSize(box);
      // A smaller window has a smaller area. Nothing may be left outside it.
      arrange(Object.fromEntries(Object.entries(now.current.pos).map(([id, at]) => [id, reachable(at, 0, box)])));
      place(first ? start(box) : { ...now.current.cam, z: limit(now.current.cam.z, box) });
      first = false;
    });
    ro.observe(v);
    // The wheel has to be a manual listener so the page itself does not scroll or zoom.
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      stop();
      const unit = e.deltaMode === 1 ? 24 : 1, c = now.current.cam;
      if (e.ctrlKey || e.metaKey) place(zoomed(c, limit(c.z * Math.exp(-Math.max(-50, Math.min(50, e.deltaY * unit)) * 0.006), now.current.size), local(e)));
      else place({ ...c, x: c.x - (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * unit, y: c.y - (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * unit });
      setMoved(true);
    };
    v.addEventListener("wheel", wheel, { passive: false });
    return () => { ro.disconnect(); v.removeEventListener("wheel", wheel); stop(); };
  }, [arrange, place, stop]);

  function keys(e: React.KeyboardEvent) {
    const a = ARROWS[e.key];
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (a) { e.preventDefault(); stop(); place({ ...now.current.cam, x: now.current.cam.x - a.x * 60, y: now.current.cam.y - a.y * 60 }); setMoved(true); }
    else if (e.key === "+" || e.key === "=") zoomTo(now.current.cam.z * 1.25);
    else if (e.key === "-") zoomTo(now.current.cam.z / 1.25);
    else if (e.key === "0") zoomTo(1);
  }

  return (
    <>
    <div ref={view} className={s.view} tabIndex={0} role="group" aria-label="Playground board. Use arrow keys to look around, plus and minus to zoom."
      style={size ? { "--x": `${cam.x}px`, "--y": `${cam.y}px`, "--z": cam.z } as React.CSSProperties : undefined}
      onPointerDown={(e) => down(e, null)} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keys}
      onClick={() => { if (tapped.current) { setOpen(tapped.current); setMoved(true); } tapped.current = null; }}>
      <div className={s.board}>
        {items.map((it) => {
          const p = pos[it.id], card = it.type === "card";
          const { w, h } = shape(it.size, card ? ratios[it.id] : 1);
          return (
            <div key={it.id} className={`${s.item} ${card ? s.card : ""}`} data-cursor-label={card ? "Open" : undefined} data-accent={it.accent} data-play
              data-held={held === it.id || undefined} data-on={selected === it.id || undefined}
              style={{ left: p.x + (it.size - w) / 2, top: p.y + (it.size - h) / 2, zIndex: order.indexOf(it.id) + 1, rotate: `${it.tilt}deg`, width: w, height: h }}
              onPointerDown={(e) => down(e, it.id)} onPointerEnter={(e) => film(e, true)} onPointerLeave={(e) => film(e, false)}
              tabIndex={0} role={card ? "button" : "group"} aria-haspopup={card ? "dialog" : undefined}
              aria-label={card ? `${it.media.name}, ${it.media.kind}. Press Enter to open it, arrow keys to move it.` : `${it.name}. Use arrow keys to move it.`}
              onFocus={(e) => { if (e.target.matches(":focus-visible")) { setSelected(it.id); follow(it, true); } }}
              onKeyDown={(e) => {
                if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.stopPropagation(); setOpen(it.id); return; }
                const a = ARROWS[e.key];
                if (!a) return;
                e.preventDefault();
                e.stopPropagation();
                stop();
                const at = now.current.pos[it.id];
                arrange({ ...now.current.pos, [it.id]: reachable({ x: at.x + a.x * 20, y: at.y + a.y * 20 }, it.size, now.current.size) });
                follow(it, false);
              }}>
              <Content it={it} onRatio={learn} />
              {selected === it.id && <Handles />}
            </div>
          );
        })}
      </div>
      <Rulers cam={cam} width={size?.w ?? 1440} height={size?.h ?? 800} />
      <p className={`mono ${s.hint}`} data-gone={moved || undefined} aria-hidden="true">{playground.hint}</p>
      <div className={s.tools} onPointerDown={(e) => e.stopPropagation()}>
        <button type="button" onClick={() => zoomTo(now.current.cam.z / 1.25)} disabled={!!size && cam.z <= least(size)} aria-label="Zoom out"><Icon name="minus" size={16} /></button>
        <button type="button" onClick={() => zoomTo(1)} aria-label={`Zoom is ${Math.round(cam.z * 100)} percent. Reset it.`} className={`mono ${s.level}`}>{Math.round(cam.z * 100)}%</button>
        <button type="button" onClick={() => zoomTo(now.current.cam.z * 1.25)} disabled={cam.z >= MAX} aria-label="Zoom in"><Icon name="plus" size={16} /></button>
        <button type="button" onClick={tidy} className="mono" data-messy={messy || undefined}>Tidy up</button>
      </div>
    </div>
    <Viewer cards={cards} open={open} ratios={ratios} onRatio={learn} onOpen={setOpen} />
    </>
  );
}
