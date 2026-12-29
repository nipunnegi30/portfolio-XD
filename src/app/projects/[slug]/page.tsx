import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockView } from "@/components/blocks/Blocks";
import { ShotViewer } from "@/components/blocks/ShotViewer";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { ImageSlot } from "@/components/ImageSlot";
import { Outline } from "@/components/Outline";
import { covers, fresh } from "@/components/projectFiles";
import { getProject, nextProject, projects } from "@/content/projects";
import type { Block } from "@/content/projects/types";
import s from "./case.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

/** Every screen on the page that opens large, in order. */
const shotsIn = (b: Block) => (b.type === "steps" ? b.items.map((x) => x.shot) : b.type === "cards" ? b.items.flatMap((x) => x.shot ?? []) : []);

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  const [{ hero }, { card: nextCard }] = await Promise.all([covers(p), covers(next)]);
  const numbered = p.sections.filter((x) => !x.opening);
  const shots = p.sections.flatMap((x) => x.blocks.flatMap(shotsIn)).map((x) => ({ id: x.src, src: fresh(x.large ?? x.src), alt: x.alt, caption: x.caption, wide: (x.ratio ?? 1) > 4 }));
  return (
    <>
      <main id="main" className={`page ${s.case}`} data-accent={p.accent}>
        <div className={s.col}>
          <Link href="/projects" className="btn"><Icon name="left" size={16} />All projects</Link>
          <p className={`mono ${s.kind}`}>Case study</p>
          <h1 className={`h3 ${s.title}`}>{p.headline}</h1>
          <p className={`lead ${s.summary}`}>{p.summary}</p>
          {p.sample && <p className={s.sample}>Sample content. The story and every number here are made up, so replace them before you publish.</p>}
          <Frame label="Hero" pad className={s.heroFrame}>
            <div className={s.hero} data-play><ImageSlot picture={hero} sizes="(max-width: 1040px) 100vw, 960px" priority /></div>
          </Frame>
          <div className={s.meta} data-links={p.links.length > 0 || undefined}>
            <dl>
              <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
              <div><dt>Domain</dt><dd>{p.domain}</dd></div>
              <div><dt>Role</dt><dd>{p.role}</dd></div>
            </dl>
            {p.links.length > 0 && (
              <div className={s.links}>
                {p.links.map((l, i) => {
                  const here = l.href.startsWith("#");
                  return <a key={l.href} href={l.href} target={here ? undefined : "_blank"} rel={here ? undefined : "noreferrer"} className={`btn ${i === 0 ? "btn-solid" : ""}`}>{l.label}<Icon name={here ? "down" : "out"} size={16} /></a>;
                })}
              </div>
            )}
          </div>
        </div>

        <div className={s.body}>
          <Outline items={p.sections.map(({ id, name }) => ({ id, name }))} />
          <div>
            {p.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className={s.section}>
                <p className={`mono ${s.tag}`} data-in="pop">{!sec.opening && `${String(numbered.indexOf(sec) + 1).padStart(2, "0")} `}{sec.name}</p>
                <h2 className={`h4 ${s.heading}`} data-opening={sec.opening || undefined}>{sec.title}</h2>
                {sec.intro && <p className={`lead ${s.intro}`}>{sec.intro}</p>}
                <div className={s.blocks}>{sec.blocks.map((b, j) => <div key={j} data-in="marquee" data-block={b.type}><BlockView block={b} /></div>)}</div>
              </section>
            ))}
            {p.closing && <div className={s.closing}><h2 className="h4">{p.closing.title}</h2><p>{p.closing.name}</p><p className={s.small}>{p.closing.note}</p></div>}
          </div>
        </div>

        <div className={s.col} data-accent={next.accent}>
          <Frame className={s.nextFrame}>
            <Link href={`/projects/${next.slug}`} className={s.next} data-play data-cursor-label="Next">
              <span><span className={s.small}>Next project</span><span className="h4">{next.headline}</span><span className="link">Read the case study</span></span>
              <span className={s.nextPic}><ImageSlot picture={nextCard} sizes="280px" /></span>
            </Link>
          </Frame>
        </div>
        {shots.length > 0 && <ShotViewer shots={shots} />}
      </main>
      <Footer />
    </>
  );
}
