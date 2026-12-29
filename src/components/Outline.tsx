"use client";
import { useEffect, useState } from "react";
import s from "./Outline.module.css";

/** Side list that marks the section on screen. Hidden on narrow screens, where it would cover the text. */
export function Outline({ items }: { items: { id: string; name: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    /* The last section that starts above the upper third of the screen. */
    const mark = () => setActive(items.findLast((i) => (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * 0.35)?.id ?? items[0]?.id);
    const io = new IntersectionObserver(mark, { rootMargin: "-30% 0px -65% 0px" });
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="On this page" className={s.outline}>
      <ul>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined}>{i.name}</a></li>)}</ul>
    </nav>
  );
}
