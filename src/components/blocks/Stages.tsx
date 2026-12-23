"use client";
import { useState } from "react";
import { Icon } from "../Icon";
import s from "./Stages.module.css";

export function Stages({ before, after, items }: { before: string; after: string; items: { name: string; before: string; after: string }[] }) {
  const [at, setAt] = useState(0);
  const item = items[at];
  return (
    <div className={s.box}>
      <ol className={s.steps}>
        {items.map((it, i) => (
          <li key={it.name}>
            <button type="button" className={s.step} aria-current={i === at ? "step" : undefined} data-done={i < at || undefined} onClick={() => setAt(i)}>
              <span className={s.dot}>{i + 1}</span>{it.name}
            </button>
          </li>
        ))}
      </ol>
      <div className={s.body}>
        <div className={s.head}>
          <div aria-live="polite"><p className={s.count}>Step {at + 1} of {items.length}</p><h4 className="h5">{item.name}</h4></div>
          <div className={s.arrows}>
            <button type="button" className="btn" disabled={at === 0} onClick={() => setAt(at - 1)} aria-label="Previous step"><Icon name="left" /></button>
            <button type="button" className="btn" disabled={at === items.length - 1} onClick={() => setAt(at + 1)} aria-label="Next step"><Icon name="right" /></button>
          </div>
        </div>
        <div className={s.compare} key={at}>
          <div><p className={s.count}>{before}</p><p>{item.before}</p></div>
          <div className={s.after}><p>{after}</p><p>{item.after}</p></div>
        </div>
      </div>
    </div>
  );
}
