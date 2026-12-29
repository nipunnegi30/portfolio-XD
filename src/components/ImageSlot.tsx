import Image from "next/image";
import { Art, type ArtName } from "./Art";
import s from "./ImageSlot.module.css";

export type Picture = {
  /** Describe what the picture shows. Required for screen readers. */
  alt: string;
  /** Path in /public, for example "/projects/spin/hero.jpg". Leave out to show the drawing. */
  src?: string;
  art: ArtName;
  /** The part that stays in view when the photo is cropped, for example "50% 20%". The middle if left out. */
  focus?: string;
  /** For a see-through picture of screens. It is shown whole, on a quiet background in the project's colour that follows the theme. */
  clear?: boolean;
  /** Shows all of the picture instead of cropping it to fill its place. For logos. */
  whole?: boolean;
};

/**
 * Fills its parent. The parent sets the size with aspect-ratio.
 * "early" loads it with the page. Use it for small pictures in something that unrolls (data-in): the browser counts those as hidden and would start too late.
 */
export function ImageSlot({ picture, sizes = "100vw", priority = false, early = false }: { picture: Picture; sizes?: string; priority?: boolean; early?: boolean }) {
  if (picture.src) {
    const image = (
      <Image src={picture.src} alt={picture.alt} fill sizes={sizes} preload={priority} loading={early ? "eager" : undefined} unoptimized={/\.(gif|svg)(\?|$)/i.test(picture.src)}
        style={{ objectFit: picture.clear || picture.whole ? "contain" : "cover", objectPosition: picture.focus }} />
    );
    return picture.clear ? <span className={s.stage}>{image}</span> : image;
  }
  return (
    <span role="img" aria-label={picture.alt} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Art name={picture.art} />
    </span>
  );
}
