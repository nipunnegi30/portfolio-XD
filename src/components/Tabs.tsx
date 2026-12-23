"use client";
import { useId, useRef, useState } from "react";
import s from "./Tabs.module.css";

/** Accessible tabs: arrow keys move, only the active tab is in the tab order. */
export function Tabs({ label, tabs, panels }: { label: string; tabs: string[]; panels: React.ReactNode[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  function onKeyDown(e: React.KeyboardEvent) {
    const last = tabs.length - 1;
    const to = e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (to === null) return;
    e.preventDefault();
    setActive(to);
    refs.current[to]?.focus();
  }
  return (
    <div className={s.box}>
      <div role="tablist" aria-label={label} className={s.list} onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button key={t} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === active}
            tabIndex={i === active ? 0 : -1} ref={(el) => { refs.current[i] = el; }} className={s.tab} onClick={() => setActive(i)}>{t}</button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div key={tabs[i]} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== active} className={s.panel}>{p}</div>
      ))}
    </div>
  );
}
