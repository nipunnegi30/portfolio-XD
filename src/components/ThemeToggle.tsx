"use client";
import { Icon } from "./Icon";
import s from "./ThemeToggle.module.css";

export function ThemeToggle() {
  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch { /* private mode: keep it for this visit */ }
    };
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || calm) return apply();
    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    root.classList.add("theme-change");
    document.startViewTransition(apply).finished.finally(() => root.classList.remove("theme-change"));
  }
  return (
    <button type="button" className={s.toggle} onClick={toggle} aria-label="Switch between light and dark theme">
      <span className={s.sun}><Icon name="sun" size={16} /></span>
      <span className={s.moon}><Icon name="moon" size={16} /></span>
      <span className={s.thumb} />
    </button>
  );
}
