import type { Block, Shot, Tag, Words } from "@/content/projects/types";
import { Icon } from "../Icon";
import { ImageSlot } from "../ImageSlot";
import { fresh } from "../projectFiles";
import s from "./Story.module.css";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;
const columns = (n: number) => ({ "--cols": n }) as React.CSSProperties;

/** Text that may start with a few bold words. */
export const Say = ({ words }: { words: Words }) => (typeof words === "string" ? words : <><strong className={s.strong}>{words.lead}</strong> {words.text}</>);
const Label = ({ tag }: { tag: Tag }) => <span className={`mono ${s.tag}`} data-on={tag.on || undefined}>{tag.text}</span>;

/** A screen that opens large. ShotViewer.tsx listens for the click, so there has to be one on the page. */
function ShotButton({ shot, sizes, className = "" }: { shot: Shot; sizes: string; className?: string }) {
  return (
    <button type="button" className={`${s.shot} ${className}`} data-shot={shot.src} data-cursor-label="Zoom" aria-label={`Enlarge: ${shot.alt}`}
      style={shot.ratio ? ({ "--ratio": shot.ratio } as React.CSSProperties) : undefined}>
      <ImageSlot picture={{ ...shot, src: fresh(shot.src) }} sizes={sizes} early />
    </button>
  );
}

export function Heading({ block }: { block: Of<"heading"> }) {
  return (
    <div className={block.small ? undefined : s.part}>
      <h3 className={block.small ? "h5" : s.big}>{block.title}</h3>
      {block.text && <p className={`lead ${s.lead}`}>{block.text}</p>}
    </div>
  );
}

export function Steps({ block }: { block: Of<"steps"> }) {
  return (
    <div>
      <h3 className="h5">{block.title}</h3>
      <ol className={s.steps} data-now={block.now || undefined} style={columns(block.columns)}>
        {block.items.map((x, i) => (
          <li key={x.name}>
            <ShotButton shot={x.shot} className={s.square} sizes={`(max-width: 809px) 50vw, ${Math.ceil(960 / block.columns)}px`} />
            <p className={s.step}>{i + 1}. {x.name}</p>
            {x.tag && <Label tag={x.tag} />}
            {x.text && <p className="muted">{x.text}</p>}
          </li>
        ))}
      </ol>
      {block.note && <p className={s.note}>{block.note}</p>}
    </div>
  );
}

/** Bars with their name in front and their value behind, so nothing has to be read from an axis. */
export function Funnel({ block }: { block: Of<"funnel"> }) {
  return (
    <div className={s.funnel}>
      <h3 className="h5">{block.title}</h3>
      <p className={`muted ${s.lead}`}>{block.text}</p>
      <ol>
        {block.bars.map((b) => (
          <li key={b.name}>
            <span>{b.name}</span>
            <span className={s.track} aria-hidden="true"><span style={{ width: `${b.percent}%` }} /></span>
            <span className={s.value}>{b.percent}%</span>
          </li>
        ))}
      </ol>
      <p className={s.note}>{block.note}</p>
    </div>
  );
}

export function Cards({ block }: { block: Of<"cards"> }) {
  const stacked = block.columns === 1;
  return (
    <div>
      <ul className={s.cards} data-plain={block.plain || undefined} style={columns(block.columns)}>
        {block.items.map((x, i) => (
          <li key={i} data-picked={x.picked ? (x.shot ? "frame" : "tint") : undefined}>
            {x.shot && !stacked && <ShotButton shot={x.shot} className={s.top} sizes="(max-width: 809px) 100vw, 320px" />}
            <div className={s.body}>
              {x.tag && <Label tag={x.tag} />}
              {x.title && <h3 className={s.name}>{x.title}</h3>}
              {x.text && <p className={s.text}><Say words={x.text} /></p>}
              {x.points && <dl>{x.points.map((q) => <div key={q.name}><dt>{q.name}</dt><dd>{q.text}</dd></div>)}</dl>}
              {x.shot && stacked && <ShotButton shot={x.shot} className={s.strip} sizes="(max-width: 1040px) 100vw, 912px" />}
            </div>
            {x.then && <p className={s.then}><Icon name="right" size={18} />{x.then}</p>}
          </li>
        ))}
      </ul>
      {block.note && <p className={s.caption}><span>{block.note}</span>{block.items.some((x) => x.shot) && <span>Tap a screen to enlarge</span>}</p>}
    </div>
  );
}
