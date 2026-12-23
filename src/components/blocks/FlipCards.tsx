"use client";
import { useState } from "react";
import { Icon } from "../Icon";
import s from "./FlipCards.module.css";

export function FlipCards({ hint, cards }: { hint: string; cards: { need: string; problem: string; opportunity: string }[] }) {
  const [flipped, setFlipped] = useState<boolean[]>(() => cards.map(() => false));
  const all = flipped.every(Boolean);
  return (
    <div>
      <div className={s.head}>
        <p className={s.hint}>{hint}</p>
        <button type="button" className="btn" onClick={() => setFlipped(cards.map(() => !all))}>
          <Icon name="flip" size={16} />{all ? "Flip all back" : "Flip all"}
        </button>
      </div>
      <div className={s.grid}>
        {cards.map((c, i) => (
          <button key={c.need} type="button" className={s.card} aria-pressed={flipped[i]}
            onClick={() => setFlipped((f) => f.map((v, j) => (j === i ? !v : v)))}>
            <span className={s.inner}>
              <span className={s.front} aria-hidden={flipped[i]}>
                <span className={s.tag}>{c.need}</span>
                <span className="h5">{c.problem}</span>
                <span className={s.more}><Icon name="flip" size={16} />What we did</span>
              </span>
              <span className={s.back} aria-hidden={!flipped[i]}>
                <span className={s.tag}>Opportunity</span>
                <span className="h5">{c.opportunity}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
