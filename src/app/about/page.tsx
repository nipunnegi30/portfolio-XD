import type { Metadata } from "next";
import { Handles } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { ImageSlot } from "@/components/ImageSlot";
import { Block, Decor } from "@/components/about/Drawings";
import { logoOf } from "@/components/about/logos";
import { Ruler } from "@/components/home/Ruler";
import { Talk } from "@/components/home/Talk";
import { Avatar, ContactLink, Note, Pill, Polaroid, Rich, Sticker } from "@/components/home/parts";
import canvas from "@/components/home/parts.module.css";
import { Letters } from "@/components/motion/Letters";
import { Doodle } from "@/components/stickers/Doodle";
import { about } from "@/content/about";
import { home } from "@/content/home";
import type { Accent } from "@/content/projects/types";
import { resume } from "@/content/resume";
import { site } from "@/content/site";
import s from "./about.module.css";

export const metadata: Metadata = { title: "About Me", description: `Who ${site.fullName} is, where the work has been, and the services on offer.` };

/** A selected area with its name on top. */
function Area({ tag, id, accent, wide = false, children }: { tag: string; id: string; accent: Accent; wide?: boolean; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} data-accent={accent} className={`${s.area} ${wide ? s.wide : ""}`}>
      <h2 id={id} className={`mono ${s.tag}`}>{tag}</h2>
      <div className={s.frame} data-in="marquee">{children}<Handles /></div>
    </section>
  );
}

export default function AboutPage() {
  const { bio, approach, history, services, capabilities, faq } = about;
  return (
    <main id="main" className={canvas.canvas}>
      <Ruler />

      <div className={s.top}><h1 className="display"><Letters text="About me" now /></h1></div>

      <Area tag={bio.tag} id="bio" accent="yellow">
        <p className="h4"><Rich parts={home.about.statement} /></p>
        <div className={s.bio}>{bio.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        <div className={s.notes}>
          <Sticker className={s.first}>{bio.notes[0]}</Sticker>
          <Polaroid picture={home.me} caption={bio.photoCaption} className={s.photo} />
          <Sticker className={s.second}>{bio.notes[1]}</Sticker>
          <Pill accent="yellow" className={s.pill}>{site.firstName}</Pill>
        </div>
        {site.resume && <a className={`btn btn-solid ${s.resume}`} href={site.resume} target="_blank" rel="noreferrer">{resume.open}<Icon name="out" size={16} /></a>}
      </Area>

      <Area tag={approach.tag} id="approach" accent="pink" wide>
        <ul className={s.cards}>
          {approach.items.map((v, i) => (
            <li key={v.title}>
              <div className={s.card} data-accent={v.accent} data-in="marquee"><h3 className="h4">{v.title}</h3><p>{v.text}</p></div>
              <p className={`hand ${s.aside}`} data-in="write" data-play><Doodle name="swoop" /><span>{v.note}</span></p>
              {i === 1 && <Pill accent="pink" className={s.pill}>{approach.pill}</Pill>}
            </li>
          ))}
        </ul>
      </Area>

      <Area tag={history.tag} id="history" accent="blue">
        <p className={`h5 ${s.timeline}`}>{history.title}</p>
        <ol className={s.jobs}>
          {history.jobs.map((job, i) => {
            const logo = logoOf(job);
            return (
              <li key={job.place} data-brand={job.logo}>
                <span className={s.logo} data-real={logo.src ? true : undefined}><ImageSlot picture={logo} sizes="108px" early /></span>
                <div><h3 className="h4">{job.place}</h3><p className={s.role}>{job.role}</p></div>
                <p>{job.text}</p>
                <p className={`mono ${s.dates}`} data-current={job.current}><Icon name={job.current ? "bolt" : "star"} size={18} />{job.from} - {job.to}</p>
                {i === 1 && <Pill accent="blue" className={s.pill}>{history.pill}</Pill>}
              </li>
            );
          })}
        </ol>
      </Area>

      <section aria-labelledby="services" className={s.services}>
        <p className={`mono ${s.status}`}><Avatar picture={home.me} size={32} />{home.status}</p>
        <h2 id="services" className={`display ${s.what}`}>
          <span className={s.line}>{services.title[0]} </span>
          <span className={s.cycle} data-play><i><Doodle name="pinwheel" /></i><span>{services.title[1]}</span><i><Doodle name="smiley" /></i><Handles /></span>
        </h2>
        <p className={s.lede}>{services.text}</p>
        <ContactLink>{home.contactLabel}</ContactLink>
        <div className={s.more}><Note>{services.note}</Note></div>
      </section>

      <ul className={s.blocks}>
        {services.items.map((v, i) => (
          <li key={v.name.join(" ")} data-accent={v.accent} data-play>
            <Block index={i} last={i === services.items.length - 1}><Decor name={v.symbol} /></Block>
            <p className={`mono ${s.number}`} aria-hidden="true">({String(i + 1).padStart(2, "0")})</p>
            <h3 className="title"><Letters text={v.name} /></h3>
            <p className={s.blurb}>{v.text}</p>
            <ul className="mono">{v.includes.map((x, n) => <li key={x} className={s.folder} data-in="pop" style={{ "--i": n } as React.CSSProperties}>{x}</li>)}</ul>
          </li>
        ))}
      </ul>

      <section aria-labelledby="capabilities" className={s.capabilities}>
        <h2 id="capabilities" className="title"><Letters text={capabilities.title} /></h2>
        <div className={s.quarters}>
          {capabilities.groups.map((g) => (
            <div key={g.name} data-accent={g.accent}>
              <h3 className={`mono ${s.folder}`}>{g.name}</h3>
              <ul>{g.skills.map((x, n) => <li key={x} data-in="pop" style={{ "--i": n } as React.CSSProperties}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq" className={s.faq}>
        <h2 id="faq" className="title"><Letters text={faq.title} /></h2>
        <ul>
          {faq.items.map((f) => (
            <li key={f.q} data-accent={f.accent} data-in="marquee" data-play>
              <p className={s.label} aria-hidden="true">{faq.cardLabel}</p>
              <span className={s.asker} aria-hidden="true"><Icon name="person" size={24} /></span>
              <div>
                <h3 className="h5">{f.q}</h3>
                <span className={s.reaction} aria-hidden="true"><Icon name={f.icon} size={16} />1</span>
              </div>
              <Avatar picture={home.me} size={48} />
              <p className={s.answer}>{f.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <Talk />
      <Ruler end />
    </main>
  );
}
