"use client";
import { useEffect, useRef } from "react";
import { Handles } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { playground } from "@/content/playground";
import { noteAccent, type Card } from "./arrange";
import { MediaView } from "./MediaView";
import s from "./Viewer.module.css";

/** An opened card: the whole picture or video, its caption, and a way to the next one. */
export function Viewer({ cards, open, ratios, onRatio, onOpen }: {
  cards: Card[]; open: string | null; ratios: Record<string, number>; onRatio: (id: string, ratio: number) => void; onOpen: (id: string | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const at = cards.findIndex((c) => c.id === open);
  const card = cards[at];
  const step = (by: number) => onOpen(cards[(at + by + cards.length) % cards.length].id);
  useEffect(() => {
    const d = dialog.current;
    if (open && d && !d.open) { d.showModal(); close.current?.focus(); }
  }, [open]);
  return (
    <dialog ref={dialog} className={s.viewer} data-accent={card?.accent} aria-label={card?.media.name} onClose={() => onOpen(null)}
      onClick={(e) => { if (!(e.target as HTMLElement).closest("[data-keep]")) dialog.current?.close(); }}
      onKeyDown={(e) => {
        // On a video these keys move through the film.
        if ((e.target as HTMLElement).tagName === "VIDEO") return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}>
      {card && (
        <div className={s.stage}>
          <figure key={card.id} className={s.figure} data-kind={card.media.src && card.media.kind} style={{ "--r": ratios[card.id] ?? (card.media.kind === "video" ? 1.6 : 1.2) } as React.CSSProperties}>
            <div className={s.frame} data-keep>
              <MediaView media={card.media} sizes="92vw" large onRatio={(r) => onRatio(card.id, r)} brokenText={playground.brokenText} />
              <Handles />
            </div>
            <figcaption data-keep>
              <span className={`hand ${s.name}`} data-accent={noteAccent[card.accent]}>{card.media.name}</span>
              {!card.media.src && <span className={s.help}>{playground.blankText}</span>}
            </figcaption>
          </figure>
          <div className={s.controls} data-keep>
            <button type="button" className="btn" onClick={() => step(-1)} aria-label="Previous"><Icon name="left" /></button>
            <span className={`mono ${s.count}`} aria-live="polite"><span className="sr">{card.media.name}, </span>{at + 1} / {cards.length}</span>
            <button type="button" className="btn" onClick={() => step(1)} aria-label="Next"><Icon name="right" /></button>
            <button ref={close} type="button" className="btn btn-solid" onClick={() => dialog.current?.close()}><Icon name="close" />Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}
