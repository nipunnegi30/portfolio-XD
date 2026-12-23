import Image from "next/image";
import { Art, type ArtName } from "./Art";

export type Picture = {
  /** Describe what the picture shows. Required for screen readers. */
  alt: string;
  /** Path in /public, for example "/projects/spin/hero.jpg". Leave out to show the drawing. */
  src?: string;
  art: ArtName;
};

/** Fills its parent. The parent sets the size with aspect-ratio. */
export function ImageSlot({ picture, sizes = "100vw", priority = false }: { picture: Picture; sizes?: string; priority?: boolean }) {
  if (picture.src)
    return <Image src={picture.src} alt={picture.alt} fill sizes={sizes} preload={priority} style={{ objectFit: "cover" }} />;
  return (
    <span role="img" aria-label={picture.alt} style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Art name={picture.art} />
    </span>
  );
}
