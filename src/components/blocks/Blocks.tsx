import type { Block } from "@/content/projects/types";
import { Icon } from "../Icon";
import { ImageSlot } from "../ImageSlot";
import { Screen, wideScreens } from "../Screens";
import { Tabs } from "../Tabs";
import { FlipCards } from "./FlipCards";
import { Gallery } from "./Gallery";
import { Stages } from "./Stages";
import { Stats } from "./Stats";
import { Cards, Funnel, Heading, Say, Steps } from "./Story";
import { SwatchButton } from "./SwatchButton";
import s from "./blocks.module.css";

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div><h5 className={s.small}>{title}</h5><ul className={s.dots}>{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
);

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return <div className={s.text}>{block.paragraphs.map((p, i) => <p key={i}><Say words={p} /></p>)}</div>;

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return <Tag className={block.ordered ? s.numbers : `${s.dots} ${s.big}`}>{block.items.map((i) => <li key={i}>{i}</li>)}</Tag>;
    }

    case "table":
      return (
        <div>
          <div className={s.scroll} tabIndex={0} role="region" aria-label="Comparison table">
            <table className={s.table} data-words={block.rows.every((r) => r.cells.every((c) => typeof c === "string")) || undefined}>
              <thead><tr>{block.columns.map((c, i) => <th key={c} scope="col" data-hl={i === block.highlight || undefined}>{c}</th>)}</tr></thead>
              <tbody>
                {block.rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">{r.name}{r.kind && <span>{r.kind}</span>}</th>
                    {r.cells.map((c, i) => (
                      <td key={i} data-hl={(i + 1 === block.highlight && !r.quiet) || undefined}>
                        {typeof c === "string" ? c : c ? <span className={s.tick}><Icon name="check" size={14} /><span className="sr">Yes</span></span> : <span className={s.no}>No</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className={s.note}>{block.note}</p>}
        </div>
      );

    case "heading": return <Heading block={block} />;
    case "steps": return <Steps block={block} />;
    case "funnel": return <Funnel block={block} />;
    case "cards": return <Cards block={block} />;
    case "gallery": return <Gallery pictures={block.pictures} caption={block.caption} />;
    case "stats": return <Stats items={block.items} note={block.note} />;
    case "flip": return <FlipCards hint={block.hint} cards={block.cards} />;
    case "stages": return <Stages before={block.before} after={block.after} items={block.items} />;

    case "personas":
      return (
        <div>
          {block.intro && <p className={s.lead}>{block.intro}</p>}
          <Tabs label="People" tabs={block.people.map((p) => `${p.name}, ${p.age}`)} panels={block.people.map((p) => (
            <div key={p.name}>
              <div className={s.personHead}>
                <div><h4 className="h4">{p.name}</h4><p className="muted">{p.about}</p></div>
                <ul className={s.tags}>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
              <div className={s.three}><List title="Wants" items={p.wants} /><List title="Struggles with" items={p.struggles} /><List title="Needs" items={p.needs} /></div>
            </div>
          ))} />
        </div>
      );

    case "callout":
      return <div className={s.callout}><p>{block.label}</p><p className="h4">{block.text}</p></div>;

    case "touchpoints":
      return (
        <ul className={s.touch}>
          {block.items.map((t) => (
            <li key={t.name} data-play>
              <div className={s.touchPic}><ImageSlot picture={t.picture} sizes="(max-width: 809px) 100vw, 320px" /></div>
              <div className={s.touchText}><p className={s.small}>{t.name}</p><h4 className="h5">{t.title}</h4><p className="muted">{t.text}</p></div>
            </li>
          ))}
        </ul>
      );

    case "screens":
      return (
        <Tabs label="Screens" tabs={block.tabs.map((t) => t.name)} panels={block.tabs.map((t) => (
          <div key={t.name}>
            <p className={s.screensText}>{t.text}</p>
            <ul className={s.screens} data-wide={t.screens.some((x) => wideScreens.includes(x.screen)) || undefined}>
              {t.screens.map((x) => (
                <li key={x.name}><Screen name={x.screen} /><p>{x.name}</p><p className={s.note}>{x.note}</p></li>
              ))}
            </ul>
          </div>
        ))} />
      );

    case "brand":
      return (
        <div>
          <div className={s.brand}>
            <div className={s.wordmark}>{block.wordmark}</div>
            <div className={s.type}><span aria-hidden="true">Aa</span><div><p>{block.typeface.name}</p><p className="muted">{block.typeface.styles}</p></div></div>
            <div className={s.swatches}><p className={s.small}>Colours</p><div>{block.main.map((c) => <SwatchButton key={c.hex} {...c} />)}</div></div>
            <div className={s.swatches}><p className={s.small}>Status</p><div>{block.states.map((c) => <SwatchButton key={c.hex} {...c} />)}</div></div>
          </div>
          <p className={s.note}>Select a colour to copy its code.</p>
        </div>
      );

    case "pair":
      return <div className={s.pair}>{block.pictures.map((p) => <div key={p.alt} data-play><ImageSlot picture={p} sizes="(max-width: 809px) 100vw, 480px" /></div>)}</div>;
  }
}
