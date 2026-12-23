"use client";
import { useEffect, useRef, useState } from "react";
import s from "./blocks.module.css";

function Count({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start) / 900));
        setN(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref} aria-hidden="true">{n}</span>;
}

export function Stats({ items, note }: { items: { value: number; suffix?: string; label: string }[]; note?: string }) {
  return (
    <div>
      <dl className={s.stats} style={{ "--n": items.length } as React.CSSProperties}>
        {items.map((i) => (
          <div key={i.label} className={s.stat}>
            <dd><Count value={i.value} /><span aria-hidden="true" className={s.suffix}>{i.suffix}</span><span className="sr">{i.value}{i.suffix}</span></dd>
            <dt>{i.label}</dt>
          </div>
        ))}
      </dl>
      {note && <p className={s.note}>{note}</p>}
    </div>
  );
}
