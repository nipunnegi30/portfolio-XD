"use client";
import { useEffect, useRef, useState } from "react";
import { Handles } from "../Frame";
import { Icon } from "../Icon";
import s from "./ShotViewer.module.css";

export type OpenShot = { id: string; src: string; alt: string; caption: string; wide?: boolean };

/** Opens the screens of a case study. Anything on the page with data-shot="<id>" opens it, and the arrows go through all of them. */
export function ShotViewer({ shots }: { shots: OpenShot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<number | null>(null);
  const shot = at === null ? undefined : shots[at];
  const step = (by: number) => setAt((i) => (i === null ? i : (i + by + shots.length) % shots.length));

  useEffect(() => {
    const open = (e: MouseEvent) => {
      const id = (e.target as Element).closest<HTMLElement>("[data-shot]")?.dataset.shot;
      const i = shots.findIndex((x) => x.id === id);
      if (i < 0) return;
      setAt(i);
      dialog.current?.showModal();
      document.documentElement.style.overflow = "hidden";
    };
    document.addEventListener("click", open);
    return () => { document.removeEventListener("click", open); document.documentElement.style.overflow = ""; };
  }, [shots]);

  return (
    <dialog ref={dialog} className={s.viewer} aria-label="Enlarged screen"
      onClose={() => { setAt(null); document.documentElement.style.overflow = ""; }}
      onClick={(e) => { if (!(e.target as HTMLElement).closest("[data-keep]")) dialog.current?.close(); }}
      onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
      {shot && at !== null && (
        <div className={s.stage}>
          <figure key={shot.id} className={s.figure}>
            <div className={s.frame} data-keep>
              {/* The file itself, not a smaller copy of it. A strip that is too wide for the screen starts at its right end, like the small one. */}
              <div ref={(el) => { if (el) el.scrollLeft = el.scrollWidth; }} className={s.sheet} data-wide={shot.wide || undefined}><img src={shot.src} alt={shot.alt} /></div>
              <Handles />
            </div>
            <figcaption data-keep aria-live="polite">{shot.caption}</figcaption>
          </figure>
          <div className={s.controls} data-keep>
            <button type="button" className="btn" onClick={() => step(-1)} aria-label="Previous"><Icon name="left" /></button>
            <span className={`mono ${s.count}`}>{at + 1} / {shots.length}</span>
            <button type="button" className="btn" onClick={() => step(1)} aria-label="Next"><Icon name="right" /></button>
            <button type="button" className="btn btn-solid" onClick={() => dialog.current?.close()}><Icon name="close" />Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
