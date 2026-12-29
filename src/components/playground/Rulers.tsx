import s from "./Rulers.module.css";

/** The x axis along the top and the y axis down the left. They follow the board, and two marks show where the mouse is. */
export function Rulers({ cam, width, height }: { cam: { x: number; y: number; z: number }; width: number; height: number }) {
  // Fewer numbers when zoomed out, so they never run into each other.
  const gap = [50, 100, 200, 500].find((n) => n * cam.z >= 70) ?? 500;
  const marks = (from: number, length: number) => {
    const out: { n: number; at: number }[] = [];
    for (let n = Math.floor(-from / cam.z / gap) * gap; n * cam.z + from <= length + 40; n += gap) out.push({ n: n || 0, at: n * cam.z + from });
    return out;
  };
  return (
    <div className={s.rulers} aria-hidden="true" style={{ "--tick": `${(gap / 2) * cam.z}px` } as React.CSSProperties}>
      <div className={s.x}>{marks(cam.x, width).map((m) => <span key={m.n} style={{ left: m.at }}>{m.n}</span>)}<i /></div>
      <div className={s.y}>{marks(cam.y, height).map((m) => <span key={m.n} style={{ top: m.at }}>{m.n}</span>)}<i /></div>
      <div className={`mono ${s.corner}`}><b>x</b><b>y</b></div>
    </div>
  );
}
