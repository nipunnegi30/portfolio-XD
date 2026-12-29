import Link from "next/link";
import { Fragment } from "react";
import { ImageSlot, type Picture } from "@/components/ImageSlot";
import { Doodle } from "@/components/stickers/Doodle";
import { home, type RichPart } from "@/content/home";
import type { Accent } from "@/content/projects/types";
import { myPhotos } from "./photos";
import s from "./parts.module.css";

/** Small pieces shared by the home page and the About me page. */
/** The stand-in for "me" becomes the real photo as soon as there is one. */
const real = (picture: Picture) => (picture === home.me ? myPhotos().nav : picture);

type Props = { children: React.ReactNode; className?: string };

export function Avatar({ picture, size }: { picture: Picture; size: number }) {
  return <span className={s.avatar} style={{ width: size, height: size }} aria-hidden="true"><ImageSlot picture={real(picture)} sizes={`${size}px`} /></span>;
}

/** A sentence with small pictures in it. */
export function Rich({ parts }: { parts: RichPart[] }) {
  return parts.map((part, i) => {
    if (typeof part === "string") return part.startsWith(".") ? null : <Fragment key={i}>{part} </Fragment>;
    const next = parts[i + 1];
    return (
      <Fragment key={i}>
        <span className={s.inline}>
          {"doodle" in part
            ? <span className={s.glyph}><Doodle name={part.doodle} /></span>
            : <span className={s.face} aria-hidden="true"><ImageSlot picture={real(part.picture)} sizes="60px" /></span>}
          {typeof next === "string" && next.startsWith(".") && next}
        </span>{" "}
      </Fragment>
    );
  });
}

/** Handwritten line with a looped pen stroke under it. */
export function Note({ children }: Props) {
  return <p className={`hand ${s.note}`} data-in="write" data-play>{children}<Doodle name="loop" className={s.strokes} /></p>;
}

/** now: it is pressed on as soon as the page opens. */
export function Sticker({ children, className = "", as: Tag = "p", now = false }: Props & { as?: "p" | "div"; now?: boolean }) {
  return <Tag className={`${s.sticker} ${className}`} data-in="pop" data-state={now ? "go" : undefined}>{children}</Tag>;
}

/** A mouse pointer with a name on it, like someone else in the file. The page sets the position. */
export function Pill({ children, accent, className = "" }: Props & { accent: Accent }) {
  return <p className={`mono ${s.pill} ${className}`} data-accent={accent}>{children}<Doodle name="cursor" /></p>;
}

export function Polaroid({ picture, caption, className = "" }: { picture: Picture; caption: string; className?: string }) {
  return (
    <figure className={`${s.polaroid} ${className}`} data-in="pop" data-play>
      <span><ImageSlot picture={real(picture)} sizes="150px" /></span>
      <figcaption className="hand">{caption}</figcaption>
    </figure>
  );
}

export function ContactLink({ children }: Props) {
  return <Link href="/contact" className={`mono ${s.cta}`} data-play data-magnet><span><Doodle name="forward" /></span>{children}</Link>;
}
