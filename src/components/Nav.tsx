"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Value } from "./CopyButton";
import { Icon } from "./Icon";
import { ImageSlot, type Picture } from "./ImageSlot";
import { ThemeToggle } from "./ThemeToggle";
import { useCopy } from "./useCopy";
import s from "./Nav.module.css";

/** A round button. Hover, focus or tap opens a card with the full email or phone number. Clicking either one copies it. */
function CopyChip({ short, name, value }: { short: string; name: string; value: string }) {
  const { state, copy } = useCopy(value);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [open]);
  // Opened again afterwards, because one way of copying moves the focus for a moment.
  const press = async () => { setOpen(true); await copy(); setOpen(true); };
  return (
    <div ref={ref} className={s.contactChip} data-open={open || undefined} data-state={state}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setOpen(true); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <button type="button" className={s.chip} onClick={press} aria-label={`Copy ${name.toLowerCase()}: ${value}`}>
        {state === "done" ? <Icon name="check" size={16} /> : state === "failed" ? <Icon name="close" size={16} /> : short}
      </button>
      {/* The round button already does this for keyboards and screen readers. */}
      <div className={s.card} aria-hidden="true">
        <p className="mono">{name}</p>
        <p className={s.value}><Value text={value} /></p>
        <button type="button" tabIndex={-1} className="btn btn-solid" onClick={press}>
          {state === "done" ? "Copied" : state === "failed" ? "Could not copy" : "Copy"}<Icon name={state === "done" ? "check" : state === "failed" ? "close" : "copy"} size={16} />
        </button>
      </div>
      <span className="sr" role="status">{state === "done" ? `${name} copied` : state === "failed" ? "Could not copy" : ""}</span>
    </div>
  );
}

export function Nav({ me }: { me: Picture }) {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const links = useRef<HTMLElement>(null);
  const [mark, setMark] = useState<React.CSSProperties | null>(null);
  // Follow the current link, and follow it again when the bar changes shape.
  useEffect(() => {
    const el = links.current;
    if (!el) return;
    const place = () => {
      const on = el.querySelector<HTMLElement>("[aria-current]");
      setMark(on ? { left: on.offsetLeft, top: on.offsetTop, width: on.offsetWidth, height: on.offsetHeight } : { width: 0 });
    };
    const ro = new ResizeObserver(place);
    ro.observe(el);
    // The links change width when their font arrives, and the bar itself does not.
    el.querySelectorAll("a").forEach((a) => ro.observe(a));
    place();
    return () => ro.disconnect();
  }, [path]);
  const accent = nav.find((n) => isActive(n.href))?.accent;
  return (
    <header className={s.bar} data-bar>
      <span className={s.progress} data-accent={accent} aria-hidden="true" />
      <nav aria-label="Main" className={s.nav} ref={links} data-marked={mark ? "" : undefined}>
        {mark && <span className={s.mark} data-accent={accent} style={mark} aria-hidden="true" />}
        {nav.map((n) => {
          const active = isActive(n.href);
          const look = { "data-accent": n.accent, className: `${s.item} ${n.href === "/contact" ? s.contact : ""}`, "aria-current": active ? "page" as const : undefined };
          const inner = <><Icon name={n.icon} size={16} /><span>{n.label}{n.newTab && !active && <span className="sr"> (opens in a new tab)</span>}</span></>;
          return n.newTab && !active
            ? <a key={n.href} href={n.href} target="_blank" rel="noreferrer" data-cursor-label="New tab" {...look}>{inner}</a>
            : <Link key={n.href} href={n.href} {...look}>{inner}</Link>;
        })}
      </nav>
      <div className={s.side}>
        <CopyChip short="EM" name="Email" value={site.email} />
        {site.phone && <CopyChip short="PH" name="Phone" value={site.phone} />}
        <span className={s.avatar} aria-hidden="true" data-play><ImageSlot picture={me} sizes="32px" /></span>
        <ThemeToggle />
      </div>
    </header>
  );
}
