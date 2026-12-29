"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "../Icon";
import { ImageSlot, type Picture } from "../ImageSlot";
import s from "./Gallery.module.css";

export function Gallery({ pictures, caption }: { pictures: Picture[]; caption: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + pictures.length) % pictures.length));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    document.documentElement.style.overflow = open !== null ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <figure>
      <div className={s.grid} data-count={Math.min(pictures.length, 5)}>
        {pictures.map((p, i) => (
          <button key={i} type="button" className={s.cell} data-play data-cursor-label="Zoom" onClick={() => setOpen(i)} aria-label={`Enlarge: ${p.alt}`}>
            <ImageSlot picture={p} sizes={i === 0 ? "(max-width: 809px) 100vw, 480px" : "(max-width: 809px) 50vw, 240px"} />
          </button>
        ))}
      </div>
      <figcaption className={s.caption}><span>{caption}</span><span>Select a photo to enlarge it</span></figcaption>

      <dialog ref={dialog} className={s.dialog} aria-label={caption} onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {open !== null && (
          <>
            <div className={s.photo}><ImageSlot picture={pictures[open]} sizes="90vw" /></div>
            <p className={s.alt} aria-live="polite">{pictures[open].alt} ({open + 1} of {pictures.length})</p>
            <div className={s.controls}>
              <button type="button" className="btn" onClick={() => step(-1)} aria-label="Previous photo"><Icon name="left" /></button>
              <button type="button" className="btn btn-solid" onClick={() => dialog.current?.close()}><Icon name="close" />Close</button>
              <button type="button" className="btn" onClick={() => step(1)} aria-label="Next photo"><Icon name="right" /></button>
            </div>
          </>
        )}
      </dialog>
    </figure>
  );
}
