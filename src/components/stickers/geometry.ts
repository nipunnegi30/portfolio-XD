/** Maths for the sticker outlines. Every shape sits in a 100 by 100 box, centred on 50 50. */
const round = (n: number) => Math.round(n * 100) / 100;
const TOP = -Math.PI / 2;
const at = (angle: number, r: number) => `${round(50 + Math.cos(angle) * r)} ${round(50 + Math.sin(angle) * r)}`;

/** Points that step between the given radii. [48, 40] makes a sunburst, [40, 8, 20, 8] a sparkle. */
export function star(points: number, radii: number[]) {
  const n = points * radii.length;
  return `M${Array.from({ length: n }, (_, i) => at(TOP + (i * Math.PI * 2) / n, radii[i % radii.length])).join("L")}z`;
}
/** A ring of arcs. They bulge out like a flower, or bite in like a bottle cap. */
export function arcs(points: number, r: number, bend: number, out: boolean) {
  const ring = Array.from({ length: points + 1 }, (_, i) => at(TOP + (i * Math.PI * 2) / points, r));
  return `M${ring[0]}${ring.slice(1).map((p) => `A${bend} ${bend} 0 0 ${out ? 1 : 0} ${p}`).join("")}z`;
}
export const turns = (n: number) => Array.from({ length: n }, (_, i) => round((360 / n) * i));
