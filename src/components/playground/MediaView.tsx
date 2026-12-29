import Image from "next/image";
import { useState } from "react";
import { Doodle } from "@/components/stickers/Doodle";
import type { Media } from "./arrange";
import s from "./MediaView.module.css";

/** Drawn in place of a file that is missing or cannot be shown. */
function Blank({ kind }: { kind: Media["kind"] }) {
  return <span className={s.blank}><span><Doodle name={kind === "video" ? "film" : "camera"} /></span></span>;
}

type Props = { media: Media; sizes: string; large?: boolean; onRatio?: (ratio: number) => void; brokenText?: string };

/** One photo, video or placeholder. It fills its parent. In the viewer (large) a video gets its controls. */
export function MediaView({ media, sizes, large = false, onRatio, brokenText }: Props) {
  const [broken, setBroken] = useState(false);
  const ratio = (w: number, h: number) => { if (w && h) onRatio?.(w / h); };
  if (!media.src || broken) return <><Blank kind={media.kind} />{broken && brokenText && <span className={s.broken}>{brokenText}</span>}</>;
  if (media.kind === "video")
    // Starting a moment in makes phones show a picture instead of a blank box.
    return (
      <video className={s.fill} data-large={large || undefined} src={large ? media.src : `${media.src}#t=0.1`} aria-label={media.name} muted loop playsInline controls={large}
        autoPlay={large && !matchMedia("(prefers-reduced-motion: reduce)").matches} preload={large ? "auto" : "metadata"} draggable={false}
        // The file may have loaded, or failed, before React was ready to hear about it.
        ref={(v) => { if (v?.error) setBroken(true); else if (v?.readyState) ratio(v.videoWidth, v.videoHeight); }}
        onLoadedMetadata={(e) => ratio(e.currentTarget.videoWidth, e.currentTarget.videoHeight)} onError={() => setBroken(true)} />
    );
  return (
    <Image className={s.fill} data-large={large || undefined} src={media.src} alt={media.name} fill sizes={sizes} loading="eager" draggable={false} unoptimized={/\.(gif|svg)\?/i.test(media.src)}
      onLoad={(e) => ratio(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)} onError={() => setBroken(true)} />
  );
}
