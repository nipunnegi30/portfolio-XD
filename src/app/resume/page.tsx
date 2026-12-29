import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { Handles } from "@/components/Frame";
import { Icon } from "@/components/Icon";
import { Letters } from "@/components/motion/Letters";
import { Doodle } from "@/components/stickers/Doodle";
import { about } from "@/content/about";
import { resume } from "@/content/resume";
import { site } from "@/content/site";
import s from "./resume.module.css";

export const metadata: Metadata = { title: "Resume", description: `Work history, education and skills of ${site.fullName}.` };

type Entry = { place: string; text: string; from: string; to: string };

function Entries({ items }: { items: Entry[] }) {
  return (
    <ol>
      {items.map((v, i) => (
        <li key={i}>
          <p className={`mono ${s.dates}`}>{v.from} - {v.to}</p>
          <div><h3 className="h5">{v.place}</h3><p>{v.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

export default function ResumePage() {
  return (
    <main id="main" className="page wrap">
      <div className={s.head} data-play><h1 className="display"><Letters text="Resume" now /></h1><div className={s.drawing}><Doodle name="resume" /></div></div>
      <article className={s.sheet} data-accent="blue">
        <header className={s.top}>
          <div><h2 className="h3">{site.fullName}</h2><p className="lead">{site.role}, {site.company}</p></div>
          {site.resume
            ? <a className="btn btn-solid" href={site.resume} target="_blank" rel="noreferrer">{resume.open}<Icon name="out" size={16} /></a>
            : <p className={s.missing}>{resume.noFile}</p>}
          <div className={s.reach}>
            <div>
              <CopyButton value={site.email} className="btn" />
              {site.phone && <CopyButton value={site.phone} name="Phone" className="btn" />}
            </div>
            <div>
              {site.socials.map((l) => (
                <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">{l.label}<Icon name="out" size={16} /></a>
              ))}
            </div>
          </div>
        </header>
        <section className={s.row} aria-labelledby="work"><h2 id="work" className="h5">{resume.work}</h2><Entries items={about.history.jobs} /></section>
        <section className={s.row} aria-labelledby="education"><h2 id="education" className="h5">{resume.education.title}</h2><Entries items={resume.education.items} /></section>
        <section className={s.row} aria-labelledby="skills">
          <h2 id="skills" className="h5">{resume.skills}</h2>
          <ul className={s.skills}>
            {about.capabilities.groups.map((g) => (
              <li key={g.name} data-accent={g.accent}><h3>{g.name}</h3><ul className="mono">{g.skills.map((x) => <li key={x}>{x}</li>)}</ul></li>
            ))}
          </ul>
        </section>
        <Handles />
      </article>
    </main>
  );
}
