import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlockView } from "@/components/blocks/Blocks";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { ImageSlot } from "@/components/ImageSlot";
import { Outline } from "@/components/Outline";
import { getProject, nextProject, projects } from "@/content/projects";
import s from "./case.module.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.name, description: p.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const next = nextProject(p.slug);
  return (
    <>
      <main id="main" className="page" data-accent={p.accent}>
        <div className={s.col}>
          <Link href="/projects" className="btn"><Icon name="left" size={16} />All projects</Link>
          <h1 className={`h3 ${s.title}`}>{p.headline}</h1>
          <p className={`lead ${s.summary}`}>{p.summary}</p>
          {p.sample && <p className={s.sample}>Sample content. The story and every number here are made up, so replace them before you publish.</p>}
          <Frame label="Hero" pad className={s.heroFrame}>
            <div className={s.hero}><ImageSlot picture={p.hero} sizes="(max-width: 1040px) 100vw, 960px" priority /></div>
          </Frame>
          <div className={s.meta}>
            <dl>
              <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
              <div><dt>Domain</dt><dd>{p.domain}</dd></div>
              <div><dt>Role</dt><dd>{p.role}</dd></div>
            </dl>
            {p.links.length > 0 && (
              <div className={s.links}>
                {p.links.map((l, i) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={`btn ${i === 0 ? "btn-solid" : ""}`}>{l.label}<Icon name="out" size={16} /></a>)}
              </div>
            )}
          </div>
        </div>

        <div className={s.body}>
          <Outline items={p.sections.map(({ id, name }) => ({ id, name }))} />
          <div>
            {p.sections.map((sec, i) => (
              <section key={sec.id} id={sec.id} className={s.section}>
                <p className={`mono ${s.tag}`}>{String(i + 1).padStart(2, "0")} {sec.name}</p>
                <h2 className={`h4 ${s.heading}`}>{sec.title}</h2>
                {sec.intro && <p className={`lead ${s.intro}`}>{sec.intro}</p>}
                <div className={s.blocks}>{sec.blocks.map((b, j) => <BlockView key={j} block={b} />)}</div>
              </section>
            ))}
          </div>
        </div>

        <div className={s.col} data-accent={next.accent}>
          <Frame className={s.nextFrame}>
            <Link href={`/projects/${next.slug}`} className={s.next}>
              <span><span className={s.small}>Next project</span><span className="h4">{next.headline}</span><span className="link">Read the case study</span></span>
              <span className={s.nextPic}><ImageSlot picture={next.hero} sizes="280px" /></span>
            </Link>
          </Frame>
        </div>
      </main>
      <Footer />
    </>
  );
}
