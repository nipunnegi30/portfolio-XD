"use client";
import { useRef, useState } from "react";

const STEP = 20;
const keep = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

/** Something stuck to the page that can be picked up with the mouse or moved with the arrow keys. It stays inside <main>. On a touch screen it stays put, so it never gets in the way of scrolling. */
export function Movable({ label, className = "", children, ...rest }: { label: string; className?: string; children: React.ReactNode; "data-accent"?: string }) {
  const [at, setAt] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const from = useRef<{ x: number; y: number; at: typeof at; room: ReturnType<typeof room> } | null>(null);

  /** How far it can still go each way. */
  const room = (el: HTMLElement) => {
    const a = el.getBoundingClientRect(), b = el.closest("main")!.getBoundingClientRect();
    return { left: b.left - a.left, right: b.right - a.right, top: b.top - a.top, bottom: b.bottom - a.bottom };
  };
  const go = (start: typeof at, r: ReturnType<typeof room>, dx: number, dy: number) =>
    setAt({ x: start.x + keep(dx, r.left, r.right), y: start.y + keep(dy, r.top, r.bottom) });

  const drop = () => { from.current = null; setHeld(false); };
  return (
    <div
      {...rest} role="group" tabIndex={0} aria-label={`${label}. Use arrow keys to move it.`}
      className={className} data-held={held || undefined} data-cursor-label="Move"
      style={{ transform: `translate(${at.x}px, ${at.y}px)` }}
      onPointerDown={(e) => {
        if (e.pointerType === "touch" || e.button) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        from.current = { x: e.clientX, y: e.clientY, at, room: room(e.currentTarget) };
        setHeld(true);
      }}
      onPointerMove={(e) => { const f = from.current; if (f) go(f.at, f.room, e.clientX - f.x, e.clientY - f.y); }}
      onPointerUp={drop} onPointerCancel={drop}
      onKeyDown={(e) => {
        const way = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!way) return;
        e.preventDefault();
        go(at, room(e.currentTarget), way[0] * STEP, way[1] * STEP);
      }}
    >
      {children}
    </div>
  );
}
