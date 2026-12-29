import { Handles } from "@/components/Frame";
import { ImageSlot } from "@/components/ImageSlot";
import { Clock } from "@/components/home/Clock";
import { ProjectStack } from "@/components/home/ProjectStack";
import { Ruler } from "@/components/home/Ruler";
import { Talk } from "@/components/home/Talk";
import { Letters } from "@/components/motion/Letters";
import { Avatar, ContactLink, Note, Pill, Polaroid, Rich, Sticker } from "@/components/home/parts";
import { myPhotos } from "@/components/home/photos";
import canvas from "@/components/home/parts.module.css";
import { covers } from "@/components/projectFiles";
import { home } from "@/content/home";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import s from "./home.module.css";

export default async function Home() {
  const { about, work } = home;
  const photos = myPhotos();
  const featured = await Promise.all(work.featured.map(async (f) => {
    const project = f.slug && getProject(f.slug);
    return project ? { ...f, picture: (await covers(project)).card } : f;
  }));
  return (
    <main id="main" className={canvas.canvas}>
      <Ruler />

      <section className={s.hero}>
        <Clock timeZone={site.timeZone} city={site.city} className={`mono ${s.clock}`} />
        <div className={s.intro} data-accent="blue">
          <Sticker className={s.now}>{home.now}</Sticker>
          <Note>{home.hello}</Note>
          <div className={s.frame}>
            <h1 className={`display ${s.name}`}><Letters text={site.displayName} now /></h1>
            <Handles />
          </div>
          <p className={`mono ${s.status}`}>{home.status}</p>
        </div>

        <div className={s.bubbles}>
          {home.bubbles.map((text, i) => (
            <button key={text} type="button" className={s.bubble} data-play><Avatar picture={i ? photos["home-right"] : photos["home-left"]} size={40} /><span><span>{text}</span></span></button>
          ))}
        </div>

        <div className={s.pitch}>
          <p className="h4"><Rich parts={home.headline} /></p>
          <ContactLink>{home.contactLabel}</ContactLink>
        </div>

        <div className={s.pills}>
          <Pill accent="yellow" className={s.role}>{site.role}</Pill>
          <Pill accent="pink" className={s.city}>{site.city}</Pill>
        </div>
      </section>

      <section className={s.about} aria-labelledby="hi">
        <svg className={s.arc} viewBox="0 0 1520 146" preserveAspectRatio="none" aria-hidden="true" data-in="write">
          <path pathLength="1" d="M0 144L62 126 140 109 201 96 298 77 360 68 430 54 502 42 572 34 638 24 700 19 800 12 862 5 922 6 986 3 1030 2 1104 4 1200 7 1290 15 1374 23 1434 37 1500 53 1520 58" />
        </svg>
        <p className={`hand ${s.note}`}>{about.note}</p>
        <h2 id="hi" className={`h4 ${s.greeting}`}>{about.greeting}<Handles /></h2>
        <p className={`h3 ${s.statement}`}><Rich parts={about.statement} /></p>
        {about.photos.map((p, i) => (
          <Polaroid key={p.caption} picture={p.picture} caption={p.caption} className={i ? s.right : s.left} />
        ))}
        <ul className={`h4 ${s.skills}`}>
          {about.skills.map((skill, i) => (
            <li key={skill.name} data-accent={skill.accent} data-in="pop" style={{ "--i": i } as React.CSSProperties}>{skill.name}</li>
          ))}
        </ul>
      </section>

      <section className={s.work} aria-labelledby="work">
        <Note>{work.note}</Note>
        <h2 id="work" className="title"><Letters text={work.title} /></h2>
        <Sticker className={s.memo}>{work.text}</Sticker>
        <div className={s.folders}><ProjectStack items={featured} linkLabel={work.linkLabel} fileLabel={work.fileLabel} /></div>
      </section>

      <Talk />
      <Ruler end />
    </main>
  );
}
