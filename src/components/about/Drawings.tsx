import { glyphs, type GlyphName } from "@/components/stickers/Doodle";
import s from "./Drawings.module.css";

/** One symbol from the sticker set, very large and tone on tone, behind each service. It turns as the page scrolls. */
export function Decor({ name }: { name: GlyphName }) {
  return <svg viewBox="0 0 100 100" className={s.decor} aria-hidden="true" focusable="false">{glyphs[name]}</svg>;
}

/** The bent line between two services: [across, down] in percent. */
const edges = [
  [[0, 97], [14, 7], [33, 83], [58, 26], [78, 86], [100, 0]],
  [[0, 99], [14, 16], [33, 79], [58, 33], [78, 80], [100, 0]],
  [[0, 99], [14, 24], [33, 80], [58, 35], [78, 76], [100, 0]],
  [[0, 90], [14, 12], [33, 88], [58, 30], [78, 78], [100, 4]],
];
const down = (y: number) => `calc(var(--edge) * ${y / 100})`;

/** Colour block with a bent top edge. The last one gets a bent bottom edge too. */
export function Block({ index, last, children }: { index: number; last: boolean; children: React.ReactNode }) {
  const top = edges[index % edges.length];
  const bottom = edges[(index + 1) % edges.length];
  const shape = [
    ...top.map(([x, y]) => `${x}% ${down(y)}`),
    ...(last ? [...bottom].reverse().map(([x, y]) => `${x}% calc(100% - var(--edge) + ${down(y)})`) : ["100% 100%", "0% 100%"]),
  ].join(", ");
  return (
    <>
      <div className={s.block} data-last={last || undefined} style={{ clipPath: `polygon(${shape})` }}>{children}</div>
      <Bend points={top} />
      {last && <Bend points={bottom} end />}
    </>
  );
}
function Bend({ points, end = false }: { points: number[][]; end?: boolean }) {
  return (
    <div className={`${s.bend} ${end ? s.end : ""}`} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points={points.map((p) => p.join(",")).join(" ")} /></svg>
      {points.map(([x, y]) => <i key={x} style={{ left: `${x}%`, top: `${y}%` }} />)}
    </div>
  );
}
